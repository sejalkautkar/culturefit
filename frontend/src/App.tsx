import { useEffect, useMemo, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { fetchCatalog, generateLooksApi, remixLookApi } from './api';
import { CartDrawer } from './components/CartDrawer';
import { EntryView } from './components/EntryView';
import { FinalFitView } from './components/FinalFitView';
import { Footer } from './components/Footer';
import { GeneratedLooksView } from './components/GeneratedLooksView';
import { Header } from './components/Header';
import { InspoModal } from './components/InspoModal';
import { PdpView } from './components/PdpView';
import { RemixStudioView } from './components/RemixStudioView';
import { SavedLooksView } from './components/SavedLooksView';
import {
  FALLBACK_CATALOG,
  FALLBACK_EDITORIAL_LOOKS,
  FALLBACK_PINTEREST_PRESETS,
  findProduct,
} from './data/catalog';
import type {
  CartEntry,
  CatalogData,
  CatalogSlotKey,
  EditorialLook,
  Gender,
  GeneratedLook,
  PinterestPreset,
  Product,
  Slot,
  ViewMode,
} from './types';

const SAVED_LOOKS_KEY = 'culturefit_saved_looks_v1';
const CART_KEY = 'culturefit_cart_v1';

const SLOT_KEY_MAP: Record<Slot, CatalogSlotKey> = {
  top: 'tops',
  bottom: 'bottoms',
  shoe: 'shoes',
  accessory: 'accessories',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function findProductById(
  catalog: CatalogData,
  id: string
): { product: Product; slot: Slot } | null {
  const genders: Gender[] = ['men', 'women'];
  for (const g of genders) {
    for (const [slot, catKey] of Object.entries(SLOT_KEY_MAP) as [
      Slot,
      CatalogSlotKey,
    ][]) {
      const found = catalog[g]?.[catKey]?.find((p) => p.id === id);
      if (found) return { product: found, slot };
    }
  }
  return null;
}

function getInitialPdpParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    const pdpId = params.get('pdp');
    if (!pdpId) return null;
    const match = findProductById(FALLBACK_CATALOG, pdpId);
    if (!match) return null;
    const slotParam = params.get('slot') as Slot | null;
    const slot: Slot =
      slotParam && slotParam in SLOT_KEY_MAP ? slotParam : match.slot;
    const size = params.get('size') || match.product.sizes[0];
    return { product: match.product, slot, size };
  } catch {
    return null;
  }
}

function getInitialLookParams(): {
  look: GeneratedLook;
  defaultSizes: Record<string, string>;
} | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const lookId = params.get('look');
    if (!lookId) return null;

    let resolved: GeneratedLook | null = null;
    const ed = FALLBACK_EDITORIAL_LOOKS.find((l) => l.id === lookId);
    if (ed) {
      resolved = {
        id: ed.id,
        title: ed.title,
        tag: ed.occasion.toUpperCase(),
        gender: ed.gender,
        pieces: {
          top: findProduct(FALLBACK_CATALOG, ed.gender, 'tops', ed.pieces.top),
          bottom: findProduct(
            FALLBACK_CATALOG,
            ed.gender,
            'bottoms',
            ed.pieces.bottom
          ),
          shoe: findProduct(FALLBACK_CATALOG, ed.gender, 'shoes', ed.pieces.shoe),
          accessory: findProduct(
            FALLBACK_CATALOG,
            ed.gender,
            'accessories',
            ed.pieces.accessory
          ),
        },
      };
    } else {
      const piecesParam = params.get('pieces');
      const genderParam = (params.get('gender') as Gender) || 'men';
      const g: Gender = genderParam === 'women' ? 'women' : 'men';
      if (piecesParam) {
        const [topId, botId, shoeId, accId] = piecesParam.split(',');
        resolved = {
          id: lookId,
          title: params.get('title') || 'CURATED LOOK',
          tag: params.get('tag') || 'CURATED',
          gender: g,
          pieces: {
            top: findProduct(FALLBACK_CATALOG, g, 'tops', topId || ''),
            bottom: findProduct(FALLBACK_CATALOG, g, 'bottoms', botId || ''),
            shoe: findProduct(FALLBACK_CATALOG, g, 'shoes', shoeId || ''),
            accessory: findProduct(
              FALLBACK_CATALOG,
              g,
              'accessories',
              accId || ''
            ),
          },
        };
      }
    }

    if (!resolved) return null;
    const defaultSizes: Record<string, string> = {};
    (Object.keys(resolved.pieces) as Slot[]).forEach((slot) => {
      const item = resolved!.pieces[slot];
      defaultSizes[slot] =
        item.sizes?.[Math.min(1, item.sizes.length - 1)] || 'One Size';
    });
    return { look: resolved, defaultSizes };
  } catch {
    return null;
  }
}

export default function App() {
  // Catalog & Editorial Data (loaded from FastAPI, with local fallback)
  const [catalog, setCatalog] = useState<CatalogData>(FALLBACK_CATALOG);
  const [editorialLooks, setEditorialLooks] = useState<EditorialLook[]>(
    FALLBACK_EDITORIAL_LOOKS
  );
  const [pinterestPresets, setPinterestPresets] = useState<PinterestPreset[]>(
    FALLBACK_PINTEREST_PRESETS
  );

  const initialPdp = useMemo(() => getInitialPdpParams(), []);
  const initialLook = useMemo(() => getInitialLookParams(), []);

  // Core Navigation View
  const [view, setView] = useState<ViewMode>(
    initialPdp ? 'pdp' : initialLook ? 'studio' : 'entry'
  );
  const [gender, setGender] = useState<Gender>('men');
  const [occasionFilter, setOccasionFilter] = useState<string>('ALL');

  // Brief & Inspiration State
  const [prompt, setPrompt] = useState<string>('');
  const [budget, setBudget] = useState<number>(35000);
  const [showFiltersPopover, setShowFiltersPopover] = useState<boolean>(false);
  const [showInspoModal, setShowInspoModal] = useState<boolean>(false);
  const [selectedInspo, setSelectedInspo] = useState<PinterestPreset | null>(
    null
  );
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isRemixing, setIsRemixing] = useState<boolean>(false);

  // Active Outfit & Remix State
  const [generatedLooks, setGeneratedLooks] = useState<GeneratedLook[]>([]);
  const [activeLook, setActiveLook] = useState<GeneratedLook | null>(
    initialLook?.look ?? null
  );
  const [lockedSlots, setLockedSlots] = useState<Record<Slot, boolean>>({
    top: false,
    bottom: false,
    shoe: false,
    accessory: false,
  });
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(
    () =>
      initialPdp
        ? { [initialPdp.slot]: initialPdp.size }
        : (initialLook?.defaultSizes ?? {})
  );
  const [swapSlot, setSwapSlot] = useState<Slot | null>(null);
  const [remixToast, setRemixToast] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);

  // PDP State (initialized when opened via ?pdp=<id> in a new tab)
  const pdpItem: Product | null = initialPdp?.product ?? null;
  const pdpSlot: Slot = initialPdp?.slot ?? 'top';

  // Final Fit Selection, Saved Looks & Global Cart Drawer
  const [checkedSlots, setCheckedSlots] = useState<Record<Slot, boolean>>({
    top: true,
    bottom: true,
    shoe: true,
    accessory: true,
  });
  const [savedLooks, setSavedLooks] = useState<GeneratedLook[]>(() =>
    loadStored<GeneratedLook[]>(SAVED_LOOKS_KEY, [])
  );
  const [cart, setCart] = useState<CartEntry[]>(() =>
    loadStored<CartEntry[]>(CART_KEY, [])
  );
  const [cartOpen, setCartOpen] = useState<boolean>(false);

  // Load catalog from FastAPI on mount
  useEffect(() => {
    fetchCatalog()
      .then((data) => {
        setCatalog(data.catalog);
        setEditorialLooks(data.editorial_looks);
        setPinterestPresets(data.pinterest_presets);
      })
      .catch(() => {
        // Keep local fallback catalog silently
      });
  }, []);

  // Persist Saved Looks & Cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SAVED_LOOKS_KEY, JSON.stringify(savedLooks));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedLooks]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Sync cart & saved looks across tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_KEY) {
        setCart(loadStored<CartEntry[]>(CART_KEY, []));
      } else if (e.key === SAVED_LOOKS_KEY) {
        setSavedLooks(loadStored<GeneratedLook[]>(SAVED_LOOKS_KEY, []));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const triggerToast = (msg: string) => {
    setRemixToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setRemixToast(''), 2400);
  };

  // Filtered Editorial Looks for "Shop By Look" Grid
  const visibleEditorialLooks = useMemo(() => {
    return editorialLooks.filter((l) => {
      if (l.gender !== gender) return false;
      if (
        occasionFilter !== 'ALL' &&
        l.occasion.toUpperCase() !== occasionFilter
      ) {
        return false;
      }
      return true;
    });
  }, [editorialLooks, gender, occasionFilter]);

  // Build 3 Complete Looks via FastAPI + Gemini (with local fallback)
  const handleGenerateLooks = async () => {
    setIsGenerating(true);
    setShowFiltersPopover(false);

    try {
      const res = await generateLooksApi({
        gender,
        budget,
        prompt,
        inspo_label: selectedInspo?.label ?? null,
        inspo_tags: selectedInspo?.tags ?? null,
      });
      setGeneratedLooks(res.looks);
      setView('looks');
      if (res.source === 'gemini') {
        triggerToast('Styled by Gemini AI');
      }
    } catch {
      // Offline fallback if backend is unreachable: rank by prompt keywords
      const cat = catalog[gender];
      const q = prompt.toLowerCase();
      const rank = (items: Product[]) =>
        [...items].sort((a, b) => {
          const score = (p: Product) => {
            const txt = `${p.brand} ${p.name} ${p.color} ${p.style.join(' ')} ${p.desc}`.toLowerCase();
            return q
              .split(/\s+/)
              .filter((w) => w.length > 2)
              .reduce((acc, w) => acc + (txt.includes(w) ? 5 : 0), 0);
          };
          return score(b) - score(a);
        });

      const tops = rank(cat.tops);
      const bottoms = rank(cat.bottoms);
      const shoes = rank(cat.shoes);
      const accessories = rank(cat.accessories);

      const directions: GeneratedLook[] = [
        {
          id: 'gen-1',
          title: prompt.trim() ? 'EXACT BRIEF MATCH' : 'THE EVERYDAY EDIT',
          tag: prompt.trim() ? 'BEST MATCH' : 'MINIMAL',
          gender,
          pieces: {
            top: tops[0],
            bottom: bottoms[0],
            shoe: shoes[0],
            accessory: accessories[0],
          },
        },
        {
          id: 'gen-2',
          title: prompt.trim() ? 'ALT STYLING 02' : 'AFTER HOURS',
          tag: prompt.trim() ? 'CURATED ALT' : 'STREETWEAR',
          gender,
          pieces: {
            top: tops[1 % tops.length],
            bottom: bottoms[0],
            shoe: shoes[0],
            accessory: accessories[1 % accessories.length],
          },
        },
        {
          id: 'gen-3',
          title: prompt.trim() ? 'ARCHIVE VARIATION 03' : 'OFF-DUTY ARCHIVE',
          tag: prompt.trim() ? 'REMIXED' : 'STATEMENT',
          gender,
          pieces: {
            top: tops[0],
            bottom: bottoms[1 % bottoms.length],
            shoe: shoes[1 % shoes.length],
            accessory: accessories[2 % accessories.length],
          },
        },
      ];
      setGeneratedLooks(directions);
      setView('looks');
    } finally {
      setIsGenerating(false);
    }
  };

  // Open any Editorial Look or Generated Look into Remix Studio (in a new tab)
  const openInStudio = (
    lookObj: EditorialLook | GeneratedLook,
    isEditorial = false
  ) => {
    if (isEditorial) {
      const ed = lookObj as EditorialLook;
      const url = `/?look=${encodeURIComponent(ed.id)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    const gen = lookObj as GeneratedLook;
    const pieces = [
      gen.pieces.top.id,
      gen.pieces.bottom.id,
      gen.pieces.shoe.id,
      gen.pieces.accessory.id,
    ].join(',');
    const params = new URLSearchParams({
      look: gen.id,
      gender: gen.gender,
      title: gen.title,
      tag: gen.tag,
      pieces,
    });
    window.open(`/?${params.toString()}`, '_blank', 'noopener,noreferrer');
  };

  // Remix all unlocked slots via FastAPI + Gemini (with local fallback)
  const handleRemixUnlocked = async (nudgeLabel = '') => {
    if (!activeLook) return;
    const unlockedCount = (Object.keys(lockedSlots) as Slot[]).filter(
      (s) => !lockedSlots[s]
    ).length;

    if (unlockedCount === 0) {
      triggerToast('All pieces are locked. Unlock at least one to remix.');
      return;
    }

    setIsRemixing(true);
    try {
      const res = await remixLookApi({
        gender: activeLook.gender,
        piece_ids: {
          top: activeLook.pieces.top.id,
          bottom: activeLook.pieces.bottom.id,
          shoe: activeLook.pieces.shoe.id,
          accessory: activeLook.pieces.accessory.id,
        },
        locked_slots: lockedSlots,
        nudge: nudgeLabel,
      });

      setActiveLook((prev) => (prev ? { ...prev, pieces: res.pieces } : prev));
      triggerToast(
        nudgeLabel
          ? `Remixed for "${nudgeLabel}"`
          : `Remixed ${res.changed_count} unlocked pieces`
      );
    } catch {
      const cat = catalog[activeLook.gender];
      const nextPieces = { ...activeLook.pieces };
      let changedCount = 0;

      (Object.keys(SLOT_KEY_MAP) as Slot[]).forEach((slot) => {
        if (!lockedSlots[slot]) {
          const options = cat[SLOT_KEY_MAP[slot]];
          if (options.length > 1) {
            const currentIdx = options.findIndex(
              (p) => p.id === activeLook.pieces[slot].id
            );
            nextPieces[slot] = options[(currentIdx + 1) % options.length];
            changedCount++;
          }
        }
      });

      setActiveLook({ ...activeLook, pieces: nextPieces });
      triggerToast(
        nudgeLabel
          ? `Remixed for "${nudgeLabel}"`
          : `Remixed ${changedCount} unlocked pieces`
      );
    } finally {
      setIsRemixing(false);
    }
  };

  const handleReplacePiece = (slot: Slot, newItem: Product) => {
    setActiveLook((prev) =>
      prev
        ? {
            ...prev,
            pieces: { ...prev.pieces, [slot]: newItem },
          }
        : prev
    );
    setSelectedSizes((prev) => ({
      ...prev,
      [slot]: newItem.sizes?.[0] || 'One Size',
    }));
    setSwapSlot(null);
    triggerToast(`Updated ${slot} to ${newItem.brand}`);
  };

  const toggleSaveLook = (look: GeneratedLook) => {
    const exists = savedLooks.some(
      (l) => l.id === look.id && l.title === look.title
    );
    if (exists) {
      setSavedLooks(
        savedLooks.filter((l) => !(l.id === look.id && l.title === look.title))
      );
      triggerToast('Removed from Saved Looks');
    } else {
      setSavedLooks([{ ...look, savedAt: 'Just now' }, ...savedLooks]);
      triggerToast('Saved to Your Looks');
    }
  };

  const addItemsToCart = (
    itemsWithSizes: { product: Product; size: string }[]
  ) => {
    setCart((prev) => {
      const updated = prev.map((entry) => ({ ...entry }));
      itemsWithSizes.forEach(({ product, size }) => {
        const existing = updated.find(
          (i) => i.product.id === product.id && i.size === size
        );
        if (existing) {
          existing.qty += 1;
        } else {
          updated.push({ product, size, qty: 1 });
        }
      });
      return updated;
    });
    setCartOpen(true);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce(
    (sum, i) => sum + i.product.price * i.qty,
    0
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans antialiased selection:bg-black selection:text-white">
      <Header
        view={view}
        setView={setView}
        savedCount={savedLooks.length}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Inline Feedback Toast */}
      {remixToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#111111] text-white text-[13px] font-medium px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
          <span>{remixToast}</span>
        </div>
      )}

      {view === 'entry' && (
        <EntryView
          catalog={catalog}
          visibleEditorialLooks={visibleEditorialLooks}
          gender={gender}
          setGender={setGender}
          occasionFilter={occasionFilter}
          setOccasionFilter={setOccasionFilter}
          prompt={prompt}
          setPrompt={setPrompt}
          budget={budget}
          setBudget={setBudget}
          showFiltersPopover={showFiltersPopover}
          setShowFiltersPopover={setShowFiltersPopover}
          selectedInspo={selectedInspo}
          setSelectedInspo={setSelectedInspo}
          onOpenInspoModal={() => setShowInspoModal(true)}
          isGenerating={isGenerating}
          onGenerate={handleGenerateLooks}
          onOpenEditorialLook={(look) => openInStudio(look, true)}
        />
      )}

      {view === 'looks' && (
        <GeneratedLooksView
          gender={gender}
          budget={budget}
          prompt={prompt}
          generatedLooks={generatedLooks}
          savedLooks={savedLooks}
          isGenerating={isGenerating}
          onBack={() => setView('entry')}
          onShuffle={handleGenerateLooks}
          onToggleSave={toggleSaveLook}
          onRemixLook={(look) => openInStudio(look, false)}
        />
      )}

      {view === 'studio' && activeLook && (
        <RemixStudioView
          catalog={catalog}
          activeLook={activeLook}
          lockedSlots={lockedSlots}
          selectedSizes={selectedSizes}
          swapSlot={swapSlot}
          isRemixing={isRemixing}
          onToggleLock={(slot) =>
            setLockedSlots((p) => ({ ...p, [slot]: !p[slot] }))
          }
          onSetSwapSlot={setSwapSlot}
          onRemixUnlocked={handleRemixUnlocked}
          onReplacePiece={handleReplacePiece}
          onOpenPdp={(item, slot) => {
            const size = selectedSizes[slot] || item.sizes[0];
            const url = `/?pdp=${encodeURIComponent(item.id)}&slot=${encodeURIComponent(slot)}&size=${encodeURIComponent(size)}`;
            window.open(url, '_blank', 'noopener,noreferrer');
          }}
          isSaved={savedLooks.some(
            (l) => l.id === activeLook.id && l.title === activeLook.title
          )}
          onToggleSave={toggleSaveLook}
          onReviewFinal={() => setView('final')}
        />
      )}

      {view === 'pdp' && pdpItem && (
        <PdpView
          item={pdpItem}
          slot={pdpSlot}
          activeLookTitle={activeLook?.title}
          selectedSize={selectedSizes[pdpSlot] || pdpItem.sizes[0]}
          onSelectSize={(sz) => {
            setSelectedSizes((prev) => ({ ...prev, [pdpSlot]: sz }));
            triggerToast(`Size ${sz} saved to your outfit`);
          }}
          onBackToStudio={() => {
            if (activeLook) {
              setView('studio');
            } else {
              window.history.replaceState(null, '', '/');
              setView('entry');
            }
          }}
          onAddSingleToCart={(product, size) =>
            addItemsToCart([{ product, size }])
          }
        />
      )}

      {view === 'final' && activeLook && (
        <FinalFitView
          activeLook={activeLook}
          checkedSlots={checkedSlots}
          selectedSizes={selectedSizes}
          onToggleSlot={(slot) =>
            setCheckedSlots((p) => ({ ...p, [slot]: !p[slot] }))
          }
          onBack={() => setView('studio')}
          onAddSelectedToBag={addItemsToCart}
          isSaved={savedLooks.some(
            (l) => l.id === activeLook.id && l.title === activeLook.title
          )}
          onSaveLook={toggleSaveLook}
        />
      )}

      {view === 'saved' && (
        <SavedLooksView
          savedLooks={savedLooks}
          onExplore={() => setView('entry')}
          onReopenStudio={(look) => openInStudio(look, false)}
        />
      )}

      {showInspoModal && (
        <InspoModal
          presets={pinterestPresets}
          onClose={() => setShowInspoModal(false)}
          onSelectPreset={(preset) => {
            setSelectedInspo(preset);
            setPrompt(preset.prompt);
            setShowInspoModal(false);
            triggerToast(`Loaded "${preset.label}" aesthetic`);
          }}
        />
      )}

      {cartOpen && (
        <CartDrawer
          cart={cart}
          cartCount={cartCount}
          cartTotal={cartTotal}
          onClose={() => setCartOpen(false)}
          onRemoveIndex={(idx) =>
            setCart(cart.filter((_, i) => i !== idx))
          }
          onCheckout={() => {
            setCartOpen(false);
            triggerToast('Demo Checkout Ready — Verified Culture Circle Cart');
          }}
        />
      )}

      <Footer />
    </div>
  );
}
