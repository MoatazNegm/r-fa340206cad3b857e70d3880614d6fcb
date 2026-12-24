// Extract of components/OrderManagement.tsx. Change only the lines between the region markers.

// inside the component, at the top (new helpers may be declared here):
//==== region r01-date-helpers ====
  const today = new Date().toISOString().split('T')[0];
  const getDatePlusDays = (dateStr: string, days: number) => {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return String(dateStr || '-');
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
  };
  // The calendar day a stored value starts with (no time-zone conversion), or '' when it has none.
  const getStoredDay = (value: unknown) => {
    const match = typeof value === 'string' ? /^\d{4}-\d{2}-\d{2}/.exec(value) : null;
    if (!match) return '';
    const d = new Date(match[0]);
    return !isNaN(d.getTime()) && d.toISOString().startsWith(match[0]) ? match[0] : '';
  };
  const isLaterThanToday = (value: unknown) => getStoredDay(value) > today;
//==== end r01-date-helpers ====

// in the form (JSX), the date field and its message:
//==== region r02-date-field ====
                        <input
                          disabled={editStatus.isFrozen}
                          type="date"
                          max={new Date().toISOString().split('T')[0]} // HTML5 constraint
                          className={`w-full p-4 border-2 rounded-2xl outline-none font-bold transition-all shadow-inner ${isLaterThanToday(orderDate)
                            ? 'bg-rose-50 border-rose-200 text-rose-600 focus:border-rose-400'
                            : 'bg-slate-50 border-slate-100 focus:bg-white focus:border-blue-500'
                            }`}
                          value={getStoredDay(orderDate)}
                          onChange={e => {
                            const newPoDate = e.target.value;
                            setOrderDate(newPoDate);
                            // R38 B9: a cleared or invalid date no longer throws "Invalid time value"; the delivery figures wait for a valid date.
                            if (deliveryInputMode === 'days') {
                              const d = new Date(newPoDate);
                              if (!isNaN(d.getTime())) {
                                d.setDate(d.getDate() + (Number(targetDeliveryDays) || 0));
                                if (!isNaN(d.getTime())) setTargetDeliveryDate(d.toISOString().split('T')[0]);
                              }
                            } else {
                              const start = new Date(newPoDate);
                              const end = new Date(targetDeliveryDate);
                              const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
                              if (Number.isFinite(diff)) setTargetDeliveryDays(diff);
                            }
                          }}
                          required
                        />
                        {isLaterThanToday(orderDate) && (
                          <div className="text-[9px] font-black text-rose-500 uppercase tracking-widest ml-1 flex items-center gap-1 animate-pulse">
                            <i className="fa-solid fa-circle-exclamation"></i> Future dates are not allowed
                          </div>
                        )}
//==== end r02-date-field ====

// in the form (JSX), the Save button:
//==== region r03-save-button ====
                  <button
                    disabled={editStatus.isFrozen || isLaterThanToday(orderDate)}
                    type="submit"
                    className={`px-16 py-5 rounded-3xl font-black uppercase text-sm tracking-[0.2em] transition-all active:scale-95 shadow-xl relative z-10 ${editStatus.isFrozen || isLaterThanToday(orderDate)
                      ? 'bg-slate-700 text-slate-500 cursor-not-allowed opacity-50'
                      : (editingOrderId ? 'bg-amber-600 hover:bg-amber-700' : activeTab === 'stock' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-900/30' : 'bg-blue-600 hover:bg-blue-700')
                      }`}
                  >
                    {editStatus.isFrozen ? 'LOCKED' : (editingOrderId ? 'Save Modification' : activeTab === 'stock' ? 'Commit Stock Order' : 'Commit Acquisition')}
                  </button>
//==== end r03-save-button ====
