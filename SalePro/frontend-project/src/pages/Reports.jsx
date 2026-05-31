import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Reports() {
  const [period, setPeriod] = useState("daily");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const load = async (p) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/sales/reports/${p}`);
      setData(data);
    } catch (err) {
      console.error("Failed to load reports", err);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => { load(period); }, [period]);

  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    if (!data) return;
    const csvData = data.sales.map(sale => ({
      Invoice: sale.invoiceNumber,
      Date: new Date(sale.salesDate).toLocaleDateString(),
      Customer: `${sale.customer?.firstName} ${sale.customer?.lastName}`,
      Product: sale.product?.productName,
      Quantity: sale.quantity,
      Payment: sale.paymentMethod,
      Total: sale.totalAmountPaid
    }));
    
    const headers = Object.keys(csvData[0]);
    const csv = [
      headers.join(','),
      ...csvData.map(row => headers.map(h => JSON.stringify(row[h])).join(','))
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales_report_${period}_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredSales = data?.sales?.filter(sale =>
    sale.invoiceNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.customer?.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.customer?.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.product?.productName?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const getPaymentMethodColor = (method) => {
    switch(method) {
      case "Cash": return "bg-green-100 text-green-700";
      case "Mobile Money": return "bg-blue-100 text-blue-700";
      case "Card": return "bg-purple-100 text-purple-700";
      case "Bank Transfer": return "bg-orange-100 text-orange-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">Sales Reports</h1>
            <p className="text-blue-100">Analyze your sales performance and track revenue</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/20 rounded-lg px-4 py-2 backdrop-blur-sm">
              <span className="font-semibold">{data?.period || period}</span>
              <span className="text-sm ml-2">Period</span>
            </div>
          </div>
        </div>
      </div>

      {/* Period Selector */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Report Period
              </h2>
              <p className="text-sm text-slate-500 mt-1">Select time range for analysis</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleExport}
                disabled={!data || loading}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export CSV
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print
              </button>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex gap-3 flex-wrap">
            {["daily", "weekly", "monthly"].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 transform hover:scale-105 ${
                  period === p 
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md" 
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-12">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-600 font-medium">Loading report data...</p>
              <p className="text-sm text-slate-500 mt-1">Please wait while we fetch your sales data</p>
            </div>
          </div>
        </div>
      )}

      {/* Report Data */}
      {data && !loading && (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <span className="text-2xl">📅</span>
                </div>
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full capitalize">
                  {data.period}
                </span>
              </div>
              <div className="text-sm text-slate-500 mb-1">Report Period</div>
              <div className="text-lg font-semibold text-slate-800">
                {new Date(data.from).toLocaleDateString()} - {new Date(data.to).toLocaleDateString()}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <span className="text-2xl">💰</span>
                </div>
              </div>
              <div className="text-sm text-slate-500 mb-1">Total Sales</div>
              <div className="text-3xl font-bold text-slate-800">{data.count}</div>
              <div className="text-xs text-slate-500 mt-2">Number of transactions</div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <span className="text-2xl">💵</span>
                </div>
              </div>
              <div className="text-sm text-slate-500 mb-1">Total Revenue</div>
              <div className="text-3xl font-bold text-emerald-600">{data.total.toLocaleString()} RWF</div>
              <div className="text-xs text-slate-500 mt-2">Gross sales amount</div>
            </div>
          </div>

          {/* Sales Detail Table */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <span className="text-xl">📋</span>
                    Sales Details
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">{filteredSales.length} transactions found</p>
                </div>
                
                {/* Search Box */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 w-64"
                  />
                </div>
              </div>
            </div>
            
            <div className="overflow-auto max-h-[500px]">
              {filteredSales.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <p className="text-slate-600">No transactions found</p>
                  <p className="text-sm text-slate-500 mt-1">Try adjusting your search</p>
                </div>
              ) : (
                <table className="w-full">
                  <thead className="bg-slate-50 sticky top-0">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Invoice</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Product</th>
                      <th className="px-6 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">Qty</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Payment</th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredSales.map((sale) => (
                      <tr key={sale._id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4">
                          <span className="text-sm font-mono font-semibold text-slate-800">
                            {sale.invoiceNumber}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(sale.salesDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-semibold">
                              {sale.customer?.firstName?.charAt(0)}{sale.customer?.lastName?.charAt(0)}
                            </div>
                            <span className="text-sm text-slate-700">
                              {sale.customer?.firstName} {sale.customer?.lastName}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">📦</span>
                            <span className="text-sm text-slate-700">{sale.product?.productName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center justify-center px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-semibold">
                            {sale.quantity}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPaymentMethodColor(sale.paymentMethod)}`}>
                            {sale.paymentMethod}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-sm font-bold text-emerald-600">
                            {sale.totalAmountPaid.toLocaleString()} RWF
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50 border-t border-slate-200">
                    <tr>
                      <td colSpan="6" className="px-6 py-3 text-right text-sm font-semibold text-slate-700">
                        Total Revenue:
                      </td>
                      <td className="px-6 py-3 text-right">
                        <span className="text-lg font-bold text-emerald-600">
                          {filteredSales.reduce((sum, sale) => sum + sale.totalAmountPaid, 0).toLocaleString()} RWF
                        </span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              )}
            </div>
          </div>

          {/* Summary Section */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-blue-800 uppercase tracking-wider">Report Summary</h4>
                <p className="text-sm text-slate-600 mt-1">
                  This report shows sales data for the <strong className="text-slate-800">{data.period}</strong> period 
                  from <strong className="text-slate-800">{new Date(data.from).toLocaleDateString()}</strong> to 
                  <strong className="text-slate-800"> {new Date(data.to).toLocaleDateString()}</strong>. 
                  Total of <strong className="text-slate-800">{data.count}</strong> transactions amounting to 
                  <strong className="text-emerald-600"> {data.total.toLocaleString()} RWF</strong>.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}