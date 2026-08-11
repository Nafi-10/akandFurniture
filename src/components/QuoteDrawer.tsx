import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, MessageSquare, ArrowRight, ShieldCheck, CheckCircle2, FileText } from 'lucide-react';
import { QuoteCartItem, PageId } from '../types';
import { BRAND_INFO } from '../data/brandInfo';

interface QuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: QuoteCartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

export const QuoteDrawer: React.FC<QuoteDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate
}) => {
  if (!isOpen) return null;

  const [deliveryRegion, setDeliveryRegion] = useState<'dhaka' | 'outside'>('dhaka');
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');

  const subtotal = (items || []).reduce((acc, item) => acc + (item?.unitPriceBDT || item?.priceBDT || 0) * (item?.quantity || 1), 0);
  const deliveryCharge = items.length > 0 ? (deliveryRegion === 'dhaka' ? 1200 : 3500) : 0;
  const grandTotal = subtotal + deliveryCharge;

  const handleWhatsAppQuote = () => {
    if (items.length === 0) return;
    let message = `Hello Akand Furniture,\nI would like to request an official quote for the following items:\n\n`;
    items.forEach((item, idx) => {
      message += `${idx + 1}. ${item.title} x${item.quantity} - ৳${(item.priceBDT * item.quantity).toLocaleString()}\n`;
    });
    message += `\nDelivery Region: ${deliveryRegion === 'dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'}`;
    message += `\nEstimated Total: ৳${grandTotal.toLocaleString()}`;
    if (userName) message += `\nCustomer Name: ${userName}`;
    if (userPhone) message += `\nPhone: ${userPhone}`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/8801711000111?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 bg-[#2D2926] text-white flex items-center justify-between border-b border-gray-800">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-[#D04A26]" />
              <h2 className="text-lg font-bold">Your Furniture Quote</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="p-5 flex-1 overflow-y-auto space-y-4">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-16 h-16 bg-[#F4EFEA] rounded-full flex items-center justify-center mx-auto text-[#D04A26]">
                  <FileText className="w-8 h-8" />
                </div>
                <p className="text-gray-900 font-bold text-base">Your Quote Cart is Empty</p>
                <p className="text-gray-500 text-xs max-w-xs mx-auto">
                  Browse our categories or combo packages to add items and generate an instant cost estimate.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onNavigate('catalog');
                  }}
                  className="mt-4 px-4 py-2 bg-[#D04A26] text-white text-xs font-bold rounded-lg hover:bg-[#B03A1A]"
                >
                  Browse Furniture Catalog
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="p-3 bg-[#F9F8F6] rounded-xl border border-[#E5E0D8] flex items-center space-x-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-gray-900 truncate">{item.title}</h4>
                    {item.selectedTierName && (
                      <span className="inline-block text-[10px] font-semibold text-[#D04A26] bg-[#D04A26]/10 px-1.5 py-0.5 rounded-xs mt-0.5">
                        {item.selectedTierName} Tier
                      </span>
                    )}
                    <p className="text-xs font-black text-gray-900 mt-1">
                      ৳ {(item.priceBDT * item.quantity).toLocaleString()}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end space-y-1">
                    <div className="flex items-center space-x-1 bg-white border border-[#E5E0D8] rounded-md px-1.5 py-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 text-gray-600 hover:text-[#D04A26]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold px-1.5">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 text-gray-600 hover:text-[#D04A26]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-[10px] text-red-500 hover:text-red-700 flex items-center pt-1"
                    >
                      <Trash2 className="w-3 h-3 mr-0.5" />
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}

            {items.length > 0 && (
              <div className="pt-4 border-t border-gray-100 space-y-3">
                {/* Region Selector */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Select Delivery Location
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => setDeliveryRegion('dhaka')}
                      className={`p-2 rounded-lg font-semibold border text-center transition-all ${
                        deliveryRegion === 'dhaka'
                          ? 'border-[#D04A26] bg-[#D04A26]/5 text-[#D04A26]'
                          : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      Inside Dhaka
                    </button>
                    <button
                      onClick={() => setDeliveryRegion('outside')}
                      className={`p-2 rounded-lg font-semibold border text-center transition-all ${
                        deliveryRegion === 'outside'
                          ? 'border-[#D04A26] bg-[#D04A26]/5 text-[#D04A26]'
                          : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      Outside Dhaka
                    </button>
                  </div>
                </div>

                {/* Optional Customer Inputs */}
                <div className="space-y-2">
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Your Name (Optional)"
                    className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#D04A26]"
                  />
                  <input
                    type="text"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    placeholder="Phone Number (Optional)"
                    className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#D04A26]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer Totals & CTA */}
          {items.length > 0 && (
            <div className="p-5 bg-[#F9F8F6] border-t border-[#E5E0D8] space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Furniture Subtotal:</span>
                  <span>৳ {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Delivery & Setup:</span>
                  <span>৳ {deliveryCharge.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base font-black text-gray-900 pt-2 border-t border-gray-200">
                  <span>Grand Total (Est.):</span>
                  <span className="text-[#D04A26]">৳ {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={handleWhatsAppQuote}
                  className="flex items-center justify-center space-x-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Quote</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onNavigate('quote-cart');
                  }}
                  className="flex items-center justify-center space-x-1 bg-[#D04A26] hover:bg-[#B03A1A] text-white py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>Full Order Page</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
