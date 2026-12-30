import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Clock,
  Monitor,
  CheckCircle2,
  Printer,
  Plus,
  Minus,
  Trash2,
  QrCode,
  FileSpreadsheet,
} from 'lucide-react';
import { demoChapters as staticDemoChapters } from '../../data/features';
import { useSiteContent } from '../../context/SiteContentContext';

const INITIAL_TABLES = [
  { id: 'T-01', label: 'Table 01', status: 'Available' },
  { id: 'T-02', label: 'Table 02', status: 'Occupied' },
  { id: 'T-03', label: 'Table 03', status: 'Available' },
  { id: 'T-04', label: 'Table 04', status: 'Billed' },
  { id: 'T-05', label: 'Table 05', status: 'Occupied' },
  { id: 'T-06', label: 'Table 06', status: 'Available' },
];

const INITIAL_TABLE_ORDERS = {
  'T-02': [{ name: 'Butter Garlic Naan', price: 70, qty: 2 }, { name: 'Mango Lassi', price: 120, qty: 1 }],
  'T-04': [{ name: 'Paneer Tikka Masala', price: 380, qty: 1 }, { name: 'Butter Garlic Naan', price: 70, qty: 1 }],
  'T-05': [{ name: 'Paneer Tikka Masala', price: 380, qty: 2 }, { name: 'Mango Lassi', price: 120, qty: 1 }],
};

const INITIAL_MENU = [
  { name: 'Paneer Tikka Masala', price: 380, available: true },
  { name: 'Butter Garlic Naan', price: 70, available: true },
  { name: 'Mango Lassi', price: 120, available: true },
];

const INITIAL_STOCK = [
  { id: 'SKU-104', name: 'Basmati Rice (25 kg)', qty: 18, unit: 'bags' },
  { id: 'SKU-219', name: 'Paneer Fresh Block', qty: 4, unit: 'kg' },
  { id: 'SKU-308', name: 'Cooking Oil (15 L)', qty: 12, unit: 'tins' },
];

const INITIAL_TRANSACTIONS = [
  { inv: 'INV-2049', table: 'T-03', mode: 'UPI', subtotal: 640, gst: 32, total: 672 },
  { inv: 'INV-2050', table: 'T-01', mode: 'Cash', subtotal: 400, gst: 20, total: 420 },
];

export default function DemoPlayer() {
  const { demoChapters: apiChapters } = useSiteContent();
  const demoChapters = apiChapters && apiChapters.length > 0 ? apiChapters : staticDemoChapters;
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Real per-table POS state
  const [tables, setTables] = useState(INITIAL_TABLES);
  const [tableOrders, setTableOrders] = useState(INITIAL_TABLE_ORDERS);
  const [menu, setMenu] = useState(INITIAL_MENU);
  const [stock, setStock] = useState(INITIAL_STOCK);
  const [activeTableId, setActiveTableId] = useState('T-02');
  const [discountPct, setDiscountPct] = useState(0);
  const [kotQueue, setKotQueue] = useState([]);
  const [selectedPayMode, setSelectedPayMode] = useState('UPI');
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [newDishName, setNewDishName] = useState('');
  const [newDishPrice, setNewDishPrice] = useState('');
  const [lastReceipt, setLastReceipt] = useState(null);

  const selectedChapter = demoChapters[chapterIndex] || demoChapters[0];

  useEffect(() => {
    if (!isPlaying) return undefined;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setChapterIndex((curr) => (curr + 1) % demoChapters.length);
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const currentCart = tableOrders[activeTableId] || [];
  const getTableSubtotal = (id) =>
    (tableOrders[id] || []).reduce((sum, item) => sum + item.price * item.qty, 0);

  const subtotal = getTableSubtotal(activeTableId);
  const discountAmt = Math.round((subtotal * discountPct) / 100);
  const taxable = Math.max(0, subtotal - discountAmt);
  const gst = Math.round(taxable * 0.05);
  const grandTotal = taxable + gst;

  const availableCount = tables.filter((t) => t.status === 'Available').length;
  const occupiedCount = tables.length - availableCount;

  const paymentTotals = transactions.reduce(
    (acc, tx) => {
      acc[tx.mode] = (acc[tx.mode] || 0) + tx.total;
      return acc;
    },
    { UPI: 27778, Cash: 17980, Card: 13700 }
  );
  const totalCollection = paymentTotals.UPI + paymentTotals.Cash + paymentTotals.Card;

  const openTableInBilling = (tableId) => {
    setActiveTableId(tableId);
    setLastReceipt(null);
    setChapterIndex(1);
    setProgress(0);
  };

  const addDishToTable = (dish) => {
    if (!dish.available) return;
    setLastReceipt(null);
    setTables((prev) =>
      prev.map((t) => (t.id === activeTableId && t.status === 'Available' ? { ...t, status: 'Occupied' } : t))
    );
    setTableOrders((prev) => {
      const existingList = prev[activeTableId] || [];
      const found = existingList.find((i) => i.name === dish.name);
      const updated = found
        ? existingList.map((i) => (i.name === dish.name ? { ...i, qty: i.qty + 1 } : i))
        : [...existingList, { name: dish.name, price: dish.price, qty: 1 }];
      return { ...prev, [activeTableId]: updated };
    });
  };

  const updateItemQty = (name, delta) => {
    setTableOrders((prev) => {
      const list = prev[activeTableId] || [];
      const updated = list
        .map((i) => (i.name === name ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0);
      return { ...prev, [activeTableId]: updated };
    });
  };

  const sendKot = () => {
    if (currentCart.length === 0) return;
    const kotId = `KOT-${1043 + kotQueue.length}`;
    setKotQueue((prev) => [
      { id: kotId, table: activeTableId, items: currentCart.reduce((s, i) => s + i.qty, 0) },
      ...prev,
    ]);
  };

  const settleAndPrint = () => {
    if (grandTotal <= 0) return;
    const invNum = `INV-${2051 + transactions.length}`;
    const tx = {
      inv: invNum,
      table: activeTableId,
      mode: selectedPayMode,
      subtotal: taxable,
      gst,
      total: grandTotal,
    };
    setTransactions((prev) => [tx, ...prev]);
    setTableOrders((prev) => ({ ...prev, [activeTableId]: [] }));
    setTables((prev) =>
      prev.map((t) => (t.id === activeTableId ? { ...t, status: 'Available' } : t))
    );
    setDiscountPct(0);
    setLastReceipt(tx);
  };

  const addNewMenuItem = (e) => {
    e.preventDefault();
    const priceNum = Number(newDishPrice);
    if (!newDishName.trim() || !priceNum || priceNum <= 0) return;
    setMenu((prev) => [...prev, { name: newDishName.trim(), price: priceNum, available: true }]);
    setNewDishName('');
    setNewDishPrice('');
  };

  const downloadCsvReport = () => {
    const header = 'Invoice,Table,PaymentMode,Subtotal,GST,Total\n';
    const rows = transactions
      .map((t) => `${t.inv},${t.table},${t.mode},${t.subtotal},${t.gst},${t.total}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'aajaika-gst-report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const cycleTableStatus = (id) => {
    const order = ['Available', 'Occupied', 'Billed'];
    setTables((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: order[(order.indexOf(t.status) + 1) % order.length] } : t
      )
    );
  };

  const resetAll = () => {
    setIsPlaying(false);
    setChapterIndex(0);
    setProgress(0);
    setTables(INITIAL_TABLES);
    setTableOrders(INITIAL_TABLE_ORDERS);
    setMenu(INITIAL_MENU);
    setStock(INITIAL_STOCK);
    setActiveTableId('T-02');
    setDiscountPct(0);
    setKotQueue([]);
    setTransactions(INITIAL_TRANSACTIONS);
    setLastReceipt(null);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Main Interactive Live Walkthrough Stage */}
      <div className="lg:col-span-8 overflow-hidden rounded-[20px] border-2 border-[#431407] bg-[#FFFFFF] shadow-xl flex flex-col">
        {/* Top Dark Terracotta App Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#431407] px-5 py-3.5 text-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
            </div>
            <span className="flex items-center gap-1.5 truncate text-xs sm:text-sm font-semibold">
              <Monitor className="h-4 w-4 shrink-0 text-[#F59E0B]" />
              <span className="truncate">{selectedChapter.screenTitle}</span>
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-0.5 text-[11px] font-bold text-[#059669]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isPlaying ? 'bg-[#10B981] animate-pulse' : 'bg-[#059669]'
              }`}
            />
            {isPlaying ? 'Auto-Walkthrough Playing' : 'Live Working POS'}
          </span>
        </div>

        {/* Live Progress Bar */}
        <div className="h-1 w-full bg-[#FFF7ED]">
          <div
            className="h-full bg-gradient-to-r from-[#7C2D12] via-[#B45309] to-[#F59E0B] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Interactive Workspace Content */}
        <div className="flex-1 bg-[#FFFBF5] p-5 sm:p-6 flex flex-col justify-between gap-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedChapter.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Chapter 1: Live Hotel Overview */}
              {selectedChapter.id === 'dashboard' && (
                <>
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    <div className="rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-2.5 sm:p-4 shadow-2xs">
                      <p className="text-[10px] sm:text-xs font-medium text-[#78716C] truncate">Settled Invoices</p>
                      <p className="mt-1 text-base sm:text-xl font-extrabold text-[#2563EB] font-display">
                        {22 + transactions.length}
                      </p>
                    </div>
                    <div className="rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-2.5 sm:p-4 shadow-2xs">
                      <p className="text-[10px] sm:text-xs font-medium text-[#78716C] truncate">Available Tables</p>
                      <p className="mt-1 text-base sm:text-xl font-extrabold text-[#10B981] font-display">
                        {availableCount} / {tables.length}
                      </p>
                    </div>
                    <div className="rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-2.5 sm:p-4 shadow-2xs">
                      <p className="text-[10px] sm:text-xs font-medium text-[#78716C] truncate">Today&apos;s Collection</p>
                      <p className="mt-1 text-base sm:text-xl font-extrabold text-[#B45309] font-display">
                        ₹{totalCollection.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-bold text-[#7C2D12] border-b border-[#E7E5E4] pb-2">
                      <span>ACTIVE TABLES ({occupiedCount})</span>
                      <span>Click Bill → to open in Billing</span>
                    </div>
                    {tables
                      .filter((t) => t.status !== 'Available')
                      .map((t) => (
                        <div
                          key={t.id}
                          className="flex items-center justify-between rounded-[10px] bg-[#FFFBF5] border border-[#E7E5E4] px-3.5 py-2.5 text-xs sm:text-sm"
                        >
                          <span className="font-mono font-bold text-[#B45309]">{t.id}</span>
                          <span className="flex-1 mx-3 font-semibold text-[#1C1917]">
                            {t.label} · {t.status}
                          </span>
                          <span className="mr-3 font-bold text-[#1C1917]">
                            ₹{getTableSubtotal(t.id)}
                          </span>
                          <button
                            type="button"
                            onClick={() => openTableInBilling(t.id)}
                            className="rounded-lg bg-gradient-to-r from-[#7C2D12] to-[#B45309] px-3 py-1 text-xs font-semibold text-white hover:brightness-110 cursor-pointer"
                          >
                            Bill →
                          </button>
                        </div>
                      ))}
                    {occupiedCount === 0 && (
                      <p className="py-3 text-center text-xs text-[#78716C]">
                        All tables settled! Open Chapter 4 or Billing to start a new table order.
                      </p>
                    )}
                  </div>
                </>
              )}

              {/* Chapter 2: Real Per-Table KOT & Billing */}
              {selectedChapter.id === 'billing' && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                  <div className="md:col-span-6 space-y-2.5">
                    {/* Table Switcher */}
                    <div className="flex flex-wrap items-center gap-1">
                      {tables.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setActiveTableId(t.id);
                            setLastReceipt(null);
                          }}
                          className={`rounded-md px-2 py-1 text-[11px] font-bold cursor-pointer ${
                            activeTableId === t.id
                              ? 'bg-[#431407] text-[#F59E0B]'
                              : 'bg-white border border-[#E7E5E4] text-[#57534E]'
                          }`}
                        >
                          {t.id}
                        </button>
                      ))}
                    </div>

                    {/* Menu Quick Add */}
                    <div className="flex flex-wrap gap-1.5">
                      {menu.map((dish) => (
                        <button
                          key={dish.name}
                          type="button"
                          disabled={!dish.available}
                          onClick={() => addDishToTable(dish)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-2.5 py-1 text-[11px] font-bold text-[#7C2D12] hover:bg-[#FDE68A]/50 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <Plus className="h-3 w-3" /> {dish.name} (₹{dish.price})
                        </button>
                      ))}
                    </div>

                    {/* Cart Items with +/-/Remove */}
                    <div className="space-y-1.5 max-h-[145px] overflow-y-auto pr-1">
                      {currentCart.length === 0 ? (
                        <div className="rounded-[10px] border border-dashed border-[#E7E5E4] bg-white p-3 text-center text-xs text-[#78716C]">
                          No items on {activeTableId}. Tap a dish above to add.
                        </div>
                      ) : (
                        currentCart.map((item) => (
                          <div
                            key={item.name}
                            className="flex items-center justify-between gap-2 rounded-[10px] border border-[#E7E5E4] bg-[#FFFFFF] px-3 py-2 text-xs"
                          >
                            <span className="font-semibold text-[#1C1917] truncate flex-1">
                              {item.name}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => updateItemQty(item.name, -1)}
                                className="rounded bg-[#FFF7ED] p-1 text-[#7C2D12] hover:bg-[#FED7AA] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-4 text-center font-bold">{item.qty}</span>
                              <button
                                type="button"
                                onClick={() => updateItemQty(item.name, 1)}
                                className="rounded bg-[#FFF7ED] p-1 text-[#7C2D12] hover:bg-[#FED7AA] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => updateItemQty(item.name, -item.qty)}
                                className="ml-1 text-[#EF4444] hover:opacity-75 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={sendKot}
                      disabled={currentCart.length === 0}
                      className="w-full rounded-[10px] border border-[#FED7AA] bg-[#FFFFFF] py-2 text-xs font-bold text-[#7C2D12] hover:bg-[#FFF7ED] disabled:opacity-45 cursor-pointer"
                    >
                      {kotQueue.some((k) => k.table === activeTableId)
                        ? `Latest ${kotQueue.find((k) => k.table === activeTableId).id} Sent ✓`
                        : 'Send KOT to Kitchen'}
                    </button>
                  </div>

                  {/* Invoice & Payment Settlement */}
                  <div className="md:col-span-6 rounded-[14px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs flex flex-col justify-between space-y-3">
                    <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-2">
                      <span className="text-xs font-bold text-[#7C2D12]">
                        INVOICE · {activeTableId}
                      </span>
                      <div className="flex gap-1">
                        {['UPI', 'Cash', 'Card'].map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setSelectedPayMode(m)}
                            className={`rounded px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                              selectedPayMode === m
                                ? 'bg-[#431407] text-[#F59E0B]'
                                : 'bg-[#FFFBF5] text-[#57534E] border border-[#E7E5E4]'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#78716C]">Discount</span>
                      <div className="flex gap-1">
                        {[0, 5, 10].map((pct) => (
                          <button
                            key={pct}
                            type="button"
                            onClick={() => setDiscountPct(pct)}
                            className={`rounded px-2 py-0.5 text-[10px] font-semibold cursor-pointer ${
                              discountPct === pct
                                ? 'bg-[#B45309] text-white'
                                : 'bg-[#FFF7ED] text-[#7C2D12]'
                            }`}
                          >
                            {pct}%
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between text-[#57534E]">
                        <span>Subtotal</span>
                        <span className="font-semibold text-[#1C1917]">₹{subtotal}</span>
                      </div>
                      {discountAmt > 0 && (
                        <div className="flex justify-between text-[#059669]">
                          <span>Discount ({discountPct}%)</span>
                          <span>-₹{discountAmt}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-[#57534E]">
                        <span>CGST + SGST (5%)</span>
                        <span className="font-semibold text-[#1C1917]">₹{gst}</span>
                      </div>
                      <div className="flex justify-between border-t border-[#E7E5E4] pt-1.5 text-sm font-extrabold text-[#7C2D12]">
                        <span>Grand Total</span>
                        <span>₹{grandTotal}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={settleAndPrint}
                      disabled={grandTotal <= 0}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-[#7C2D12] to-[#B45309] py-2.5 text-xs font-bold text-white hover:brightness-110 disabled:opacity-45 cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      {lastReceipt
                        ? `${lastReceipt.inv} Settled ₹${lastReceipt.total} ✓`
                        : `Settle via ${selectedPayMode} & Print`}
                    </button>
                  </div>
                </div>
              )}

              {/* Chapter 3: Purchase & Add Menu Item */}
              {selectedChapter.id === 'inventory' && (
                <div className="space-y-4">
                  <div className="rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                        Menu Catalogue (Click to Toggle Stock)
                      </span>
                      <form onSubmit={addNewMenuItem} className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={newDishName}
                          onChange={(e) => setNewDishName(e.target.value)}
                          placeholder="Dish name"
                          className="w-28 rounded-lg border border-[#E7E5E4] px-2 py-1 text-xs text-[#1C1917]"
                        />
                        <input
                          type="number"
                          value={newDishPrice}
                          onChange={(e) => setNewDishPrice(e.target.value)}
                          placeholder="₹"
                          className="w-16 rounded-lg border border-[#E7E5E4] px-2 py-1 text-xs text-[#1C1917]"
                        />
                        <button
                          type="submit"
                          className="rounded-lg bg-[#7C2D12] px-2.5 py-1 text-xs font-bold text-white cursor-pointer"
                        >
                          + Add
                        </button>
                      </form>
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {menu.map((dish) => (
                        <button
                          key={dish.name}
                          type="button"
                          onClick={() =>
                            setMenu((prev) =>
                              prev.map((m) =>
                                m.name === dish.name ? { ...m, available: !m.available } : m
                              )
                            )
                          }
                          className={`rounded-[10px] border p-2.5 text-left transition-all cursor-pointer ${
                            dish.available
                              ? 'border-[#A7F3D0] bg-[#ECFDF5]'
                              : 'border-[#FECACA] bg-[#FEF2F2]'
                          }`}
                        >
                          <p className="text-xs font-bold text-[#1C1917] truncate">{dish.name}</p>
                          <p
                            className={`mt-0.5 text-[11px] font-semibold ${
                              dish.available ? 'text-[#059669]' : 'text-[#EF4444]'
                            }`}
                          >
                            {dish.available ? `● ₹${dish.price} · In Stock` : '○ Sold Out'}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                      Raw Material Stock
                    </p>
                    {stock.map((s) => (
                      <div key={s.id} className="flex items-center justify-between text-xs py-1">
                        <span className="font-medium text-[#1C1917]">{s.name}</span>
                        <div className="flex items-center gap-2.5">
                          <span className="font-bold text-[#7C2D12]">
                            {s.qty} {s.unit}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setStock((prev) =>
                                prev.map((x) => (x.id === s.id ? { ...x, qty: x.qty + 5 } : x))
                              )
                            }
                            className="rounded border border-[#FED7AA] bg-[#FFF7ED] px-2 py-0.5 text-[10px] font-bold text-[#B45309] hover:bg-[#FDE68A]/50 cursor-pointer"
                          >
                            +5 Restock
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Chapter 4: Interactive Tables */}
              {selectedChapter.id === 'customers' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                      Tap table to cycle status · Or open in Billing
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309]">
                      <QrCode className="h-3 w-3" /> {availableCount} Available · {occupiedCount}{' '}
                      Busy
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {tables.map((t) => {
                      const cls =
                        t.status === 'Available'
                          ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]'
                          : t.status === 'Occupied'
                          ? 'border-[#FECACA] bg-[#FEF2F2] text-[#EF4444]'
                          : 'border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]';
                      return (
                        <div key={t.id} className={`rounded-[12px] border p-3 ${cls}`}>
                          <button
                            type="button"
                            onClick={() => cycleTableStatus(t.id)}
                            className="w-full text-left cursor-pointer"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-extrabold">{t.label}</span>
                              <span className="text-[10px] font-bold uppercase">{t.status}</span>
                            </div>
                          </button>
                          <div className="mt-2 flex items-center justify-between text-[11px] font-semibold">
                            <span>₹{getTableSubtotal(t.id)}</span>
                            <button
                              type="button"
                              onClick={() => openTableInBilling(t.id)}
                              className="underline cursor-pointer"
                            >
                              Open Bill →
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Chapter 5: Live Transactions & Real CSV Download */}
              {selectedChapter.id === 'reports' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#7C2D12]">
                      <span>Total: ₹{totalCollection.toLocaleString('en-IN')}</span>
                      <span className="text-[#78716C]">·</span>
                      <span>UPI ₹{paymentTotals.UPI.toLocaleString('en-IN')}</span>
                      <span className="text-[#78716C]">·</span>
                      <span>Cash ₹{paymentTotals.Cash.toLocaleString('en-IN')}</span>
                    </div>
                    <button
                      type="button"
                      onClick={downloadCsvReport}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#047857] cursor-pointer"
                    >
                      <FileSpreadsheet className="h-3.5 w-3.5" />
                      Download CSV Report
                    </button>
                  </div>

                  <div className="rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs space-y-2 max-h-[180px] overflow-y-auto">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                      Live Settled Invoices Ledger
                    </p>
                    {transactions.map((tx) => (
                      <div
                        key={tx.inv}
                        className="flex items-center justify-between rounded-lg bg-[#FFFBF5] border border-[#E7E5E4] px-3 py-2 text-xs"
                      >
                        <span className="font-mono font-bold text-[#B45309]">{tx.inv}</span>
                        <span className="font-medium text-[#1C1917]">
                          {tx.table} · {tx.mode}
                        </span>
                        <span className="font-bold text-[#059669]">₹{tx.total}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Walkthrough Playback Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E5E4] pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-r from-[#7C2D12] to-[#B45309] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FFFFFF] hover:brightness-110 transition cursor-pointer shadow-sm"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {isPlaying ? 'Pause Walkthrough' : 'Auto-Play Walkthrough'}
              </button>
              <button
                type="button"
                onClick={resetAll}
                aria-label="Reset live state"
                className="inline-flex items-center justify-center rounded-[10px] border border-[#E7E5E4] bg-[#FFFFFF] p-2 text-[#57534E] hover:text-[#7C2D12] hover:bg-[#FFF7ED] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-[#57534E] max-w-md">{selectedChapter.summary}</p>
          </div>
        </div>
      </div>

      {/* Right Chapter Selector */}
      <div className="lg:col-span-4 rounded-[20px] border border-[#E7E5E4] bg-[#FFFFFF] p-5 shadow-md space-y-3">
        <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
            Walkthrough Chapters
          </h3>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#059669]">
            <CheckCircle2 className="h-3.5 w-3.5" /> Real POS State
          </span>
        </div>
        <div className="space-y-2.5">
          {demoChapters.map((chapter, idx) => {
            const active = chapter.id === selectedChapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => {
                  setChapterIndex(idx);
                  setProgress(0);
                }}
                className={`w-full text-left rounded-[12px] p-3.5 transition-all border cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#7C2D12] to-[#B45309] border-transparent text-white shadow-md'
                    : 'bg-[#FFFBF5] border-[#E7E5E4] text-[#57534E] hover:border-[#FED7AA] hover:text-[#7C2D12]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold">{chapter.title}</span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs ${
                      active ? 'text-[#FDE68A]' : 'text-[#78716C]'
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    {chapter.duration}
                  </span>
                </div>
                <p
                  className={`mt-1 text-xs line-clamp-2 ${
                    active ? 'text-white/85' : 'text-[#78716C]'
                  }`}
                >
                  {chapter.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
