import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalSales: 0,
    totalCustomers: 0,
    totalProducts: 0,
    pendingOrders: 0,
    salesGrowth: 0,
    customerGrowth: 0,
    revenueData: [],
    recentSales: []
  });
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState("weekly");

  // Simulate fetching dashboard data
  useEffect(() => {
    fetchDashboardData();
  }, [selectedPeriod]);

  const fetchDashboardData = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setStats({
        totalSales: 124500,
        totalCustomers: 1284,
        totalProducts: 342,
        pendingOrders: 42,
        salesGrowth: 12.5,
        customerGrowth: 8.2,
        revenueData: [32000, 45000, 38000, 52000, 48000, 61000, 59000],
        recentSales: [
          { id: 1, customer: "John Doe", amount: 1250, status: "completed", date: "2024-01-15" },
          { id: 2, customer: "Jane Smith", amount: 890, status: "pending", date: "2024-01-14" },
          { id: 3, customer: "Robert Johnson", amount: 2100, status: "completed", date: "2024-01-13" },
          { id: 4, customer: "Emily Davis", amount: 540, status: "processing", date: "2024-01-12" },
          { id: 5, customer: "Michael Brown", amount: 3200, status: "completed", date: "2024-01-11" }
        ]
      });
      setLoading(false);
    }, 1000);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "completed": return "bg-green-100 text-green-700";
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "processing": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 lg:p-8 text-white shadow-xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">
              Welcome back, {user?.username}! 👋
            </h1>
            <p className="text-blue-100">
              Here's what's happening with your business today.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200">
              Download Report
            </button>
            <Link 
              to="/sales/new" 
              className="px-4 py-2 bg-white text-blue-600 hover:bg-gray-100 rounded-lg font-semibold transition-all duration-200"
            >
              + New Sale
            </Link>
          </div>
        </div>
      </div>

      {/* Period Selector */}
      <div className="flex justify-end">
        <div className="inline-flex bg-white rounded-xl shadow-sm border border-slate-200 p-1">
          {["daily", "weekly", "monthly", "yearly"].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                selectedPeriod === period
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Sales"
          value={`$${stats.totalSales.toLocaleString()}`}
          change={`+${stats.salesGrowth}%`}
          icon="💰"
          color="from-green-500 to-green-600"
          bgColor="bg-green-50"
        />
        <StatCard
          title="Total Customers"
          value={stats.totalCustomers.toLocaleString()}
          change={`+${stats.customerGrowth}%`}
          icon="👥"
          color="from-blue-500 to-blue-600"
          bgColor="bg-blue-50"
        />
        <StatCard
          title="Total Products"
          value={stats.totalProducts.toLocaleString()}
          change="+12"
          icon="📦"
          color="from-purple-500 to-purple-600"
          bgColor="bg-purple-50"
        />
        <StatCard
          title="Pending Orders"
          value={stats.pendingOrders.toString()}
          change="-5"
          icon="📋"
          color="from-orange-500 to-orange-600"
          bgColor="bg-orange-50"
          negative={true}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Revenue Overview</h3>
              <p className="text-sm text-slate-500">Weekly revenue trends</p>
            </div>
            <select className="text-sm border border-slate-300 rounded-lg px-3 py-1.5 bg-white">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
          <div className="h-64">
            <RevenueChart data={stats.revenueData} />
          </div>
        </div>

        {/* Sales Distribution */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Sales Distribution</h3>
              <p className="text-sm text-slate-500">By product category</p>
            </div>
          </div>
          <div className="space-y-4">
            <DistributionItem category="Electronics" percentage={45} color="bg-blue-600" />
            <DistributionItem category="Clothing" percentage={25} color="bg-green-600" />
            <DistributionItem category="Home & Living" percentage={20} color="bg-purple-600" />
            <DistributionItem category="Books" percentage={10} color="bg-orange-600" />
          </div>
        </div>
      </div>

      {/* Recent Sales Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Recent Sales</h3>
              <p className="text-sm text-slate-500">Latest transactions</p>
            </div>
            <Link to="/sales" className="text-sm text-blue-600 hover:text-blue-700 font-semibold">
              View All →
            </Link>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {stats.recentSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-600">#{sale.id}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">{sale.customer}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-800">${sale.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(sale.status)}`}>
                      {sale.status.charAt(0).toUpperCase() + sale.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{sale.date}</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">Loading dashboard data...</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Stat Card Component
function StatCard({ title, value, change, icon, color, bgColor, negative = false }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl ${bgColor} flex items-center justify-center text-2xl`}>
          {icon}
        </div>
        <span className={`text-sm font-semibold ${negative ? 'text-red-600' : 'text-green-600'}`}>
          {change}
        </span>
      </div>
      <h3 className="text-2xl font-bold text-slate-800 mb-1">{value}</h3>
      <p className="text-sm text-slate-500">{title}</p>
    </div>
  );
}

// Revenue Chart Component
function RevenueChart({ data }) {
  const maxValue = Math.max(...data);
  const chartHeight = 200;

  return (
    <div className="h-full flex items-end gap-3">
      {data.map((value, index) => {
        const height = (value / maxValue) * chartHeight;
        const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        return (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div className="relative w-full group">
              <div 
                className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-lg transition-all duration-300 hover:from-blue-600 hover:to-blue-500"
                style={{ height: `${height}px` }}
              >
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  ${value.toLocaleString()}
                </div>
              </div>
            </div>
            <span className="text-xs text-slate-500">{days[index]}</span>
          </div>
        );
      })}
    </div>
  );
}

// Distribution Item Component
function DistributionItem({ category, percentage, color }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-slate-700">{category}</span>
        <span className="text-sm font-semibold text-slate-800">{percentage}%</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
        <div 
          className={`${color} h-2 rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}