"""Gemini AI styling engine with smart deterministic fallback."""

from __future__ import annotations

import concurrent.futures
import json
import os
from typing import Any, Callable, TypeVar

from catalog import CATALOG, find_product

T = TypeVar("T")
GEMINI_TIMEOUT_SECONDS = 10.0


def _call_with_timeout(fn: Callable[[], T], timeout: float = GEMINI_TIMEOUT_SECONDS) -> T:
    """Run a blocking SDK call in a worker thread with a hard timeout."""
    executor = concurrent.futures.ThreadPoolExecutor(max_workers=1)
    future = executor.submit(fn)
    try:
        return future.result(timeout=timeout)
    finally:
        executor.shutdown(wait=False, cancel_futures=True)

SLOT_TO_CAT_KEY = {
    "top": "tops",
    "bottom": "bottoms",
    "shoe": "shoes",
    "accessory": "accessories",
}


def _compact_catalog(gender: str) -> dict[str, list[dict[str, Any]]]:
    """Build a compact representation of catalog items for the LLM prompt."""
    gender_cat = CATALOG[gender]
    compact: dict[str, list[dict[str, Any]]] = {}
    for slot, cat_key in SLOT_TO_CAT_KEY.items():
        compact[slot] = [
            {
                "id": item["id"],
                "brand": item["brand"],
                "name": item["name"],
                "price": item["price"],
                "style": item["style"],
                "color": item["color"],
            }
            for item in gender_cat[cat_key]
        ]
    return compact


def _get_gemini_client():
    """Return a google.genai Client if GEMINI_API_KEY is set, else None."""
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        return None
    try:
        from google import genai

        return genai.Client(api_key=api_key)
    except Exception:
        return None


def _resolve_look_pieces(gender: str, piece_ids: dict[str, str]) -> dict[str, dict[str, Any]]:
    return {
        slot: find_product(gender, cat_key, piece_ids.get(slot, ""))
        for slot, cat_key in SLOT_TO_CAT_KEY.items()
    }


SYNONYM_GROUPS: list[tuple[set[str], set[str]]] = [
    ({"beige", "tan", "khaki", "ivory", "oatmeal", "sand", "ecru", "offwhite"}, {"cream", "oatmeal", "ivory"}),
    ({"shirt", "overshirt", "button", "collared"}, {"overshirt", "shirt"}),
    ({"tee", "tshirt", "t-shirt"}, {"tee"}),
    ({"hoodie", "sweatshirt", "fleece", "pullover"}, {"hoodie", "fleece", "knit"}),
    ({"jacket", "coat", "outerwear", "workwear"}, {"jacket"}),
    ({"jeans", "denim"}, {"denim", "jeans"}),
    ({"pants", "trousers", "cargo", "cargos", "bottoms"}, {"trousers", "cargo", "cargos", "denim", "jeans"}),
    ({"jordan", "jordans", "aj1", "nike"}, {"jordan", "nike"}),
    ({"samba", "adidas"}, {"adidas", "samba", "spezial"}),
    ({"nb", "newbalance"}, {"new balance", "550"}),
    ({"black", "dark", "onyx", "graphite", "charcoal"}, {"black", "charcoal", "graphite", "onyx"}),
    ({"white", "sea", "clean"}, {"white", "sea salt", "ivory"}),
    ({"blue", "ice", "vintage"}, {"blue"}),
    ({"pink", "rose"}, {"pink", "rose"}),
]


STOP_WORDS = {"with", "and", "the", "for", "color", "colour", "fit", "outfit", "look", "under", "wear", "as", "in", "on", "of", "a", "an"}


def _expand_prompt_terms(prompt_lower: str) -> list[str]:
    """Extract normalized tokens and fashion synonyms from a user prompt."""
    cleaned = "".join(ch if ch.isalnum() or ch.isspace() else " " for ch in prompt_lower)
    tokens = [t for t in cleaned.split() if len(t) > 1 and t not in STOP_WORDS]
    expanded = list(tokens)
    token_set = set(tokens)
    for triggers, additions in SYNONYM_GROUPS:
        if token_set & triggers:
            expanded.extend(additions)
    return list(dict.fromkeys(expanded))


def _fallback_generate_looks(gender: str, budget: int, prompt: str) -> list[dict[str, Any]]:
    """Deterministic outfit generation when Gemini API is unavailable."""
    cat = CATALOG[gender]
    prompt_lower = prompt.lower().strip()
    terms = _expand_prompt_terms(prompt_lower)

    def rank_items(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
        scored = []
        for idx, item in enumerate(items):
            score = 0
            text = (
                f"{item['brand']} {item['name']} {item['color']} "
                f"{' '.join(item['style'])} {item['desc']}"
            ).lower()
            name_color = f"{item['brand']} {item['name']} {item['color']}".lower()
            for term in terms:
                if term in name_color:
                    score += 5
                elif term in text:
                    score += 2
            if item["price"] <= budget * 0.45:
                score += 1
            scored.append((score, -idx, item))
        scored.sort(key=lambda x: (x[0], x[1]), reverse=True)
        return [x[2] for x in scored]

    if prompt_lower:
        tops = rank_items(cat["tops"])
        bottoms = rank_items(cat["bottoms"])
        shoes = rank_items(cat["shoes"])
        accessories = rank_items(cat["accessories"])

        return [
            {
                "id": "gen-1",
                "title": "EXACT BRIEF MATCH",
                "tag": "BEST MATCH",
                "gender": gender,
                "pieces": {
                    "top": tops[0],
                    "bottom": bottoms[0],
                    "shoe": shoes[0],
                    "accessory": accessories[0],
                },
            },
            {
                "id": "gen-2",
                "title": "ALT STYLING 02",
                "tag": "CURATED ALT",
                "gender": gender,
                "pieces": {
                    "top": tops[1 % len(tops)],
                    "bottom": bottoms[0],
                    "shoe": shoes[0],
                    "accessory": accessories[1 % len(accessories)],
                },
            },
            {
                "id": "gen-3",
                "title": "ARCHIVE VARIATION 03",
                "tag": "REMIXED",
                "gender": gender,
                "pieces": {
                    "top": tops[0],
                    "bottom": bottoms[1 % len(bottoms)],
                    "shoe": shoes[1 % len(shoes)],
                    "accessory": accessories[2 % len(accessories)],
                },
            },
        ]

    return [
        {
            "id": "gen-1",
            "title": "THE EVERYDAY EDIT",
            "tag": "MINIMAL",
            "gender": gender,
            "pieces": {
                "top": cat["tops"][2] if len(cat["tops"]) > 2 else cat["tops"][0],
                "bottom": cat["bottoms"][-1],
                "shoe": cat["shoes"][1] if len(cat["shoes"]) > 1 else cat["shoes"][0],
                "accessory": cat["accessories"][0],
            },
        },
        {
            "id": "gen-2",
            "title": "AFTER HOURS",
            "tag": "STREETWEAR",
            "gender": gender,
            "pieces": {
                "top": cat["tops"][1] if len(cat["tops"]) > 1 else cat["tops"][0],
                "bottom": cat["bottoms"][0],
                "shoe": cat["shoes"][0],
                "accessory": cat["accessories"][1] if len(cat["accessories"]) > 1 else cat["accessories"][0],
            },
        },
        {
            "id": "gen-3",
            "title": "OFF-DUTY ARCHIVE",
            "tag": "STATEMENT",
            "gender": gender,
            "pieces": {
                "top": cat["tops"][0],
                "bottom": cat["bottoms"][1] if len(cat["bottoms"]) > 1 else cat["bottoms"][0],
                "shoe": cat["shoes"][-1],
                "accessory": cat["accessories"][-1],
            },
        },
    ]


def generate_looks(
    gender: str,
    budget: int = 35000,
    prompt: str = "",
    inspo_label: str | None = None,
    inspo_tags: list[str] | None = None,
) -> tuple[list[dict[str, Any]], str]:
    """Generate 3 curated 4-piece outfits using Gemini or local fallback.

    Returns (looks, source) where source is 'gemini' or 'fallback'.
    """
    client = _get_gemini_client()
    if client is None:
        return _fallback_generate_looks(gender, budget, prompt), "fallback"

    compact = _compact_catalog(gender)
    inspo_context = ""
    if inspo_label:
        tags_str = ", ".join(inspo_tags or [])
        inspo_context = f"Visual inspiration reference: {inspo_label} ({tags_str}).\n"

    styling_prompt = (
        "You are a senior streetwear and luxury stylist for Culture Circle's FIT LAB.\n"
        f"Gender: {gender}\n"
        f"Target total outfit budget: under ₹{budget} INR (stay close or under when possible).\n"
        f"User brief: {prompt or 'Curate 3 distinct, cohesive streetwear/luxury outfits.'}\n"
        f"{inspo_context}"
        "Select 3 distinct 4-piece outfits strictly using the product IDs from the catalog below.\n"
        f"Catalog:\n{json.dumps(compact, ensure_ascii=False)}"
    )

    schema = {
        "type": "object",
        "properties": {
            "looks": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {"type": "string"},
                        "title": {"type": "string"},
                        "tag": {"type": "string"},
                        "top_id": {"type": "string"},
                        "bottom_id": {"type": "string"},
                        "shoe_id": {"type": "string"},
                        "accessory_id": {"type": "string"},
                    },
                    "required": ["id", "title", "tag", "top_id", "bottom_id", "shoe_id", "accessory_id"],
                },
            }
        },
        "required": ["looks"],
    }

    try:
        interaction = _call_with_timeout(
            lambda: client.interactions.create(
                model="gemini-4-hydrogen",
                input=styling_prompt,
                response_format={
                    "type": "text",
                    "mime_type": "application/json",
                    "schema": schema,
                },
            )
        )
        data = json.loads(interaction.output_text or "{}")
        raw_looks = data.get("looks", [])[:3]
        if not raw_looks:
            return _fallback_generate_looks(gender, budget, prompt), "fallback"

        resolved = []
        for idx, raw in enumerate(raw_looks):
            resolved.append(
                {
                    "id": raw.get("id") or f"gen-{idx + 1}",
                    "title": (raw.get("title") or f"CURATED LOOK 0{idx + 1}").upper(),
                    "tag": (raw.get("tag") or "CURATED").upper(),
                    "gender": gender,
                    "pieces": _resolve_look_pieces(
                        gender,
                        {
                            "top": raw.get("top_id", ""),
                            "bottom": raw.get("bottom_id", ""),
                            "shoe": raw.get("shoe_id", ""),
                            "accessory": raw.get("accessory_id", ""),
                        },
                    ),
                }
            )
        return resolved, "gemini"
    except Exception:
        return _fallback_generate_looks(gender, budget, prompt), "fallback"


def _fallback_remix(
    gender: str,
    current_pieces: dict[str, dict[str, Any]],
    locked_slots: dict[str, bool],
    nudge: str = "",
) -> tuple[dict[str, dict[str, Any]], int]:
    """Cycle unlocked slots deterministically, respecting nudge hints."""
    cat = CATALOG[gender]
    next_pieces = dict(current_pieces)
    changed = 0
    nudge_lower = nudge.lower()

    for slot, cat_key in SLOT_TO_CAT_KEY.items():
        if locked_slots.get(slot):
            continue
        options = cat[cat_key]
        if len(options) <= 1:
            continue

        current_id = current_pieces[slot]["id"]
        candidates = [item for item in options if item["id"] != current_id]

        if "lower budget" in nudge_lower:
            candidates.sort(key=lambda x: x["price"])
        elif "darker" in nudge_lower:
            candidates.sort(
                key=lambda x: (
                    0 if any(c in x["color"].lower() for c in ("black", "charcoal", "onyx", "espresso")) else 1,
                    x["price"],
                )
            )
        elif "minimal" in nudge_lower:
            candidates.sort(
                key=lambda x: (0 if "Minimal" in x["style"] else 1, x["price"])
            )
        else:
            current_idx = next((i for i, p in enumerate(options) if p["id"] == current_id), -1)
            candidates = [options[(current_idx + 1) % len(options)]]

        next_pieces[slot] = candidates[0]
        changed += 1

    return next_pieces, changed


def remix_look(
    gender: str,
    current_piece_ids: dict[str, str],
    locked_slots: dict[str, bool],
    nudge: str = "",
) -> tuple[dict[str, dict[str, Any]], int, str]:
    """Remix unlocked pieces of an outfit using Gemini or local fallback."""
    current_pieces = _resolve_look_pieces(gender, current_piece_ids)
    unlocked_slots = [slot for slot in SLOT_TO_CAT_KEY if not locked_slots.get(slot)]

    if not unlocked_slots:
        return current_pieces, 0, "none"

    client = _get_gemini_client()
    if client is None:
        pieces, changed = _fallback_remix(gender, current_pieces, locked_slots, nudge)
        return pieces, changed, "fallback"

    compact = _compact_catalog(gender)
    remix_prompt = (
        "You are a streetwear stylist for Culture Circle FIT LAB.\n"
        f"Gender: {gender}\n"
        f"Current outfit piece IDs: {json.dumps(current_piece_ids)}\n"
        f"Locked slots (DO NOT CHANGE): {json.dumps([s for s, v in locked_slots.items() if v])}\n"
        f"Unlocked slots to refresh: {json.dumps(unlocked_slots)}\n"
        f"Styling nudge: {nudge or 'Fresh alternative combination that pairs well with the locked pieces.'}\n"
        "Pick new product IDs for the unlocked slots from the catalog below (avoid repeating the exact same IDs for unlocked slots when alternatives exist).\n"
        f"Catalog:\n{json.dumps(compact, ensure_ascii=False)}"
    )

    schema = {
        "type": "object",
        "properties": {
            "top_id": {"type": "string"},
            "bottom_id": {"type": "string"},
            "shoe_id": {"type": "string"},
            "accessory_id": {"type": "string"},
        },
        "required": ["top_id", "bottom_id", "shoe_id", "accessory_id"],
    }

    try:
        interaction = _call_with_timeout(
            lambda: client.interactions.create(
                model="gemini-4-hydrogen",
                input=remix_prompt,
                response_format={
                    "type": "text",
                    "mime_type": "application/json",
                    "schema": schema,
                },
            )
        )
        data = json.loads(interaction.output_text or "{}")
        updated_ids = dict(current_piece_ids)
        for slot in unlocked_slots:
            proposed = data.get(f"{slot}_id")
            if proposed:
                updated_ids[slot] = proposed
        return _resolve_look_pieces(gender, updated_ids), len(unlocked_slots), "gemini"
    except Exception:
        pieces, changed = _fallback_remix(gender, current_pieces, locked_slots, nudge)
        return pieces, changed, "fallback"
