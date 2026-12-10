import { ShoppingBag, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import type { CartEntry } from '../types';

interface CartDrawerProps {
  cart: CartEntry[];
  cartCount: number;
  cartTotal: number;
  onClose: () => void;
  onRemoveIndex: (idx: number) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  cart,
  cartCount,
  cartTotal,
  onClose,
  onRemoveIndex,
  onCheckout,
}: CartDrawerProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        <div className="px-6 h-16 border-b border-[#EFEFEF] flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-[#111111]">
            Your Bag ({cartCount})
          </h2>
          <button
            onClick={onClose}
            className="text-[#767676] hover:text-[#111111]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-8 h-8 text-[#CCCCCC] mx-auto mb-3" />
              <p className="text-[14px] font-semibold text-[#111111]">
                Your bag is empty
              </p>
              <p className="text-[12px] text-[#767676] mt-1">
                Build a fit in FIT LAB to add verified pieces together.
              </p>
            </div>
          ) : (
            cart.map((entry, idx) => (
              <div
                key={`${entry.product.id}-${entry.size}-${idx}`}
                className="flex gap-3.5 pb-4 border-b border-[#F2F2F2]"
              >
                <img
                  src={entry.product.image}
                  alt={entry.product.name}
                  className="w-16 h-16 rounded-xl object-cover bg-[#F7F7F7]"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-bold text-[#111111] truncate">
                    {entry.product.brand}
                  </p>
                  <p className="text-[12px] text-[#666666] truncate">
                    {entry.product.name}
                  </p>
                  <p className="text-[11px] text-[#888888] mt-0.5">
                    Size: {entry.size} · Qty: {entry.qty}
                  </p>
                  <p className="text-[13px] font-bold text-[#111111] mt-1 tabular-nums">
                    {formatINR(entry.product.price * entry.qty)}
                  </p>
                </div>
                <button
                  onClick={() => onRemoveIndex(idx)}
                  className="text-[#999999] hover:text-[#D32F2F] self-start"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-[#EFEFEF] bg-[#FAFAFA]">
            <div className="flex justify-between items-baseline mb-4">
              <span className="text-[13px] font-semibold text-[#666666]">
                Subtotal
              </span>
              <span className="text-[20px] font-bold text-[#111111] tabular-nums">
                {formatINR(cartTotal)}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full h-12 rounded-lg bg-[#111111] text-white text-[13px] font-bold hover:bg-[#2A2A2A]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
