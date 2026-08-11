import React, { useState } from 'react';
import { ShoppingBag, Trash2, Plus, Minus, Send, MessageCircle, FileText, Check, ShieldCheck, Truck, ArrowLeft, ArrowRight, MapPin, Building, Sparkles } from 'lucide-react';
import { PageId, QuoteCartItem, BD_DISTRICTS } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';

interface QuoteCartPageProps {
  quoteItems: QuoteCartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onNavigate: (page: PageId, extraData?: any) => void;
  previousPage?: PageId;
}

export const QuoteCartPage: React.FC<QuoteCartPageProps> = ({
  quoteItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate,
  previousPage = 'home'
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('Dhaka');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [needsAssembly, setNeedsAssembly] = useState(true);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const subtotal = (quoteItems || []).reduce((acc, item) => acc + (item?.unitPriceBDT || 0) * (item?.quantity || 1), 0);
  
  // Delivery estimation logic
  const deliveryCost = selectedDistrict === 'Dhaka' ? 1500 : selectedDistrict === 'Chittagong' ? 3000 : 4500;
  const assemblyCost = needsAssembly ? Math.round(subtotal * 0.02) : 0; // 2% assembly fee
  const grandTotal = subtotal + deliveryCost + assemblyCost;

  const handleWhatsAppSend = () => {
    if (!customerName || !customerPhone) {
      alert('Please enter your Name and Phone Number to submit the quote request.');
      return;
    }

    let message = `*AKAND FURNITURE - OFFICIAL QUOTE REQUEST*\n`;
    message += `--------------------------------------\n`;
    message += `*Customer Name:* ${customerName}\n`;
    message += `*Phone:* ${customerPhone}\n`;
    message += `*Email:* ${customerEmail || 'N/A'}\n`;
    message += `*District:* ${selectedDistrict}\n`;
    message += `*Address:* ${deliveryAddress || 'N/A'}\n`;
    message += `*Assembly Included:* ${needsAssembly ? 'Yes' : 'No'}\n\n`;

    message += `*REQUESTED ITEMS:*\n`;
    quoteItems.forEach((item, index) => {
      message += `${index + 1}. *${item.title}* (${item.type.toUpperCase()})\n`;
      if (item.subInfo) message += `   Details: ${item.subInfo}\n`;
      message += `   Qty: ${item.quantity} x ৳${item.unitPriceBDT.toLocaleString()} = ৳${(item.unitPriceBDT * item.quantity).toLocaleString()}\n\n`;
    });

    message += `--------------------------------------\n`;
    message += `*Subtotal:* ৳${subtotal.toLocaleString()}\n`;
    message += `*Delivery Fee (${selectedDistrict}):* ৳${deliveryCost.toLocaleString()}\n`;
    if (needsAssembly) message += `*Assembly Service:* ৳${assemblyCost.toLocaleString()}\n`;
    message += `*ESTIMATED TOTAL:* ৳${grandTotal.toLocaleString()}\n`;
    if (specialInstructions) message += `\n*Note:* ${specialInstructions}\n`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/8801711998877?text=${encoded}`, '_blank');
    setQuoteSubmitted(true);
  };

  return (
    <div className="space-y-8 pb-20">
      
      {/* Breadcrumb */}
      <Breadcrumb
        currentPage="quote-cart"
        pageTitle="Your Quote Request Cart"
        onNavigate={onNavigate}
        previousPage={previousPage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Banner */}
        <div className="bg-[#2D2926] text-white rounded-3xl p-6 sm:p-10 border-4 border-[#D04A26] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-[#D04A26]/20 border border-[#D04A26] px-3 py-1 rounded-full text-xs font-bold text-[#E56A48] mb-2">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Instant Bulk Quote Generator</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-white">
              Request Official Price Quote
            </h1>
            <p className="text-xs text-gray-300 mt-1 max-w-xl">
              Get an instant itemized invoice with delivery and professional assembly estimate delivered to your WhatsApp.
            </p>
          </div>

          <button
            onClick={() => onNavigate('catalog')}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/20 transition-all flex items-center space-x-2 cursor-pointer w-fit"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Add More Items</span>
          </button>
        </div>

        {quoteItems.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#E5E0D8] p-12 text-center space-y-4 max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-[#F4EFEA] text-[#D04A26] rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 font-serif">Your Quote Request is Empty</h2>
            <p className="text-xs text-gray-600">
              Browse our problem-solver catalog or combo packages and add items to generate a free estimation invoice.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={() => onNavigate('packages')}
                className="px-5 py-2.5 bg-[#D04A26] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
              >
                Browse Combo Packages
              </button>
              <button
                onClick={() => onNavigate('catalog')}
                className="px-5 py-2.5 bg-[#2D2926] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
              >
                View Product Catalog
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Items List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-[#E5E0D8]">
                <span className="text-xs font-bold text-gray-900">
                  Total Items in Request: ({quoteItems.length})
                </span>
                <button
                  onClick={onClearCart}
                  className="text-xs font-bold text-red-600 hover:text-red-800 flex items-center space-x-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
              </div>

              {quoteItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl border border-[#E5E0D8] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
                  
                  <div className="flex items-center space-x-4">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl border border-gray-100 flex-shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="space-y-1">
                      <span className="text-[9px] font-extrabold uppercase bg-[#F4EFEA] text-[#D04A26] px-2 py-0.5 rounded-sm">
                        {item.type}
                      </span>
                      <h3 className="font-bold text-sm text-gray-900">{item.title}</h3>
                      {item.subInfo && (
                        <p className="text-xs text-gray-500 font-medium">{item.subInfo}</p>
                      )}
                      <p className="text-xs font-bold text-[#D04A26]">
                        ৳ {item.unitPriceBDT.toLocaleString()} each
                      </p>
                    </div>
                  </div>

                  {/* Quantity & Actions */}
                  <div className="flex items-center justify-between w-full sm:w-auto sm:space-x-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    <div className="flex items-center border border-[#E5E0D8] rounded-xl overflow-hidden bg-[#F9F8F6]">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 text-gray-600 hover:bg-[#EAE2D8] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-black text-gray-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 text-gray-600 hover:bg-[#EAE2D8] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="block font-black text-gray-900 text-sm">
                        ৳ {(item.unitPriceBDT * item.quantity).toLocaleString()}
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[10px] text-red-500 font-bold hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Customer Details & Checkout Form */}
            <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-[#E5E0D8] p-6 lg:p-8 space-y-6 shadow-sm">
              <h2 className="text-xl font-bold font-serif text-gray-900 border-b pb-3">
                Delivery & Assembly Details
              </h2>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-gray-800 block mb-1">
                    Your Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Rafiqul Islam"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#F9F8F6] border border-[#E5E0D8] p-2.5 rounded-xl font-medium focus:outline-hidden focus:border-[#D04A26]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-gray-800 block mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="017XXXXXXXX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#F9F8F6] border border-[#E5E0D8] p-2.5 rounded-xl font-medium focus:outline-hidden focus:border-[#D04A26]"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-gray-800 block mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-[#F9F8F6] border border-[#E5E0D8] p-2.5 rounded-xl font-medium focus:outline-hidden focus:border-[#D04A26]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-gray-800 block mb-1">
                      Division / District
                    </label>
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className="w-full bg-[#F9F8F6] border border-[#E5E0D8] p-2.5 rounded-xl font-bold text-gray-900 focus:outline-hidden focus:border-[#D04A26]"
                    >
                      {BD_DISTRICTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-gray-800 block mb-1">
                      Detailed Area Address
                    </label>
                    <input
                      type="text"
                      placeholder="House, Road, Block..."
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="w-full bg-[#F9F8F6] border border-[#E5E0D8] p-2.5 rounded-xl font-medium focus:outline-hidden focus:border-[#D04A26]"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-[#F4EFEA] rounded-xl border border-[#EAE2D8]">
                  <input
                    type="checkbox"
                    id="assembly"
                    checked={needsAssembly}
                    onChange={(e) => setNeedsAssembly(e.target.checked)}
                    className="w-4 h-4 text-[#D04A26] rounded-sm border-gray-300"
                  />
                  <label htmlFor="assembly" className="text-xs font-bold text-gray-900 cursor-pointer">
                    Include On-Site Technician Assembly Service (+2%)
                  </label>
                </div>

                <div>
                  <label className="font-bold text-gray-800 block mb-1">
                    Special Customization Instructions / Notes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Specify dimensions, color preferences, or delivery date constraints..."
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="w-full bg-[#F9F8F6] border border-[#E5E0D8] p-2 rounded-xl font-medium focus:outline-hidden focus:border-[#D04A26]"
                  />
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#E5E0D8] space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Products Subtotal:</span>
                  <span className="font-bold text-gray-900">৳ {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Freight Delivery ({selectedDistrict}):</span>
                  <span className="font-bold text-gray-900">৳ {deliveryCost.toLocaleString()}</span>
                </div>
                {needsAssembly && (
                  <div className="flex justify-between text-gray-600">
                    <span>In-House Assembly Service (2%):</span>
                    <span className="font-bold text-gray-900">৳ {assemblyCost.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-black text-gray-900 pt-2 border-t border-gray-300">
                  <span>Grand Estimated Total:</span>
                  <span className="text-[#D04A26]">৳ {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Send Button */}
              <button
                onClick={handleWhatsAppSend}
                className="w-full py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send Request via Official WhatsApp</span>
              </button>

              {quoteSubmitted && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold text-center">
                  ✓ Request redirected to WhatsApp! An Akand representative will confirm availability shortly.
                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
