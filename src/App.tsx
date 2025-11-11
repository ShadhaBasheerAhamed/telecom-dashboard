import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { DashboardHeader } from './components/DashboardHeader';
import { SubHeader } from './components/SubHeader';
import { StatCard } from './components/StatCard';
import { StatisticsPanel } from './components/StatisticsPanel';
import { ChartPanel } from './components/ChartPanel';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';

// Chart Data
const registrationsData = [
  { day: '21', value: 0 },
  { day: '22', value: 0 },
  { day: '23', value: 0 },
  { day: '24', value: 0 },
  { day: '25', value: 0 },
  { day: '26', value: 0 },
  { day: '27', value: 0 },
];

const renewalsData = [
  { day: '21', value: 1 },
  { day: '22', value: 5 },
  { day: '23', value: 2 },
  { day: '24', value: 4 },
  { day: '25', value: 3 },
  { day: '26', value: 3 },
  { day: '27', value: 1 },
];

const expiredData = [
  { day: '21', value: 0 },
  { day: '22', value: 0 },
  { day: '23', value: 0 },
  { day: '24', value: 0 },
  { day: '25', value: 0 },
  { day: '26', value: 0 },
  { day: '27', value: 0 },
];

const complaintsData = [
  { name: 'Open', value: 0 },
  { name: 'Reopened', value: 0 },
  { name: 'Progress', value: 0 },
  { name: 'Resolved', value: 0 },
  { name: 'Closed', value: 0 },
];

const onlineUsersData = [
  { hour: '00:00', users: 40 },
  { hour: '04:00', users: 35 },
  { hour: '08:00', users: 60 },
  { hour: '12:00', users: 80 },
  { hour: '16:00', users: 100 },
  { hour: '20:00', users: 104 },
  { hour: '23:00', users: 90 },
];

const invoicePaymentsData = [
  { month: 'May', amount: 1200 },
  { month: 'Jun', amount: 1800 },
  { month: 'Jul', amount: 1500 },
  { month: 'Aug', amount: 2200 },
  { month: 'Sep', amount: 1900 },
  { month: 'Oct', amount: 2400 },
];

const onlinePaymentsData = [
  { month: 'May', online: 800, offline: 400 },
  { month: 'Jun', online: 1200, offline: 600 },
  { month: 'Jul', online: 1000, offline: 500 },
  { month: 'Aug', online: 1500, offline: 700 },
  { month: 'Sep', online: 1300, offline: 600 },
  { month: 'Oct', online: 1600, offline: 800 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleSearch = (query: string) => {
    console.log('Searching for:', query);
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Toaster position="top-right" theme="dark" />
      
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      
      <div className="lg:ml-64 transition-all duration-300">
        <DashboardHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} onSearch={handleSearch} />
        <SubHeader />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="p-6 space-y-6"
        >
          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <StatCard
              title="TOTAL"
              value="179"
              color="text-blue-400"
              details={[
                { label: 'Today', value: 5 },
                { label: 'This Week', value: 23 },
                { label: 'This Month', value: 89 },
              ]}
            />
            <StatCard
              title="ACTIVE"
              value="112"
              color="text-cyan-400"
              details={[
                { label: 'Premium', value: 67 },
                { label: 'Standard', value: 45 },
              ]}
            />
            <StatCard
              title="ONLINE"
              value="104"
              color="text-green-400"
              details={[
                { label: 'Peak Hours', value: 120 },
                { label: 'Off-Peak', value: 50 },
              ]}
            />
            <StatCard
              title="EXPIRED"
              value="67"
              color="text-yellow-400"
              details={[
                { label: 'Last 7 Days', value: 12 },
                { label: 'Last 30 Days', value: 67 },
              ]}
            />
            <StatCard title="SUSPENDED" value="0" color="text-red-500" />
            <StatCard title="DISABLED" value="0" color="text-slate-500" />
          </div>
          
          {/* Statistics Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatisticsPanel
              title="Customer Statistics"
              items={[
                { label: 'New Customers', value: 7 },
                { label: 'FDP Crossed Users', value: 1 },
                { label: 'Registered Today', value: 0 },
                { label: 'Registered Yesterday', value: 4 },
                { label: 'Registered This Month', value: 5 },
                { label: 'Registered Last Month', value: 6 },
              ]}
            />
            
            <StatisticsPanel
              title="Customer Statistics"
              showRefresh={true}
              items={[
                { label: 'Tomorrow Expired', value: 0 },
                { label: 'Expiring in next 7 days', value: 54 },
                { label: 'Expiring prev 7 days', value: 0 },
                { label: 'Net Verified Customers', value: 1 },
              ]}
            />
            
            <StatisticsPanel
              title="Finance Statistics"
              items={[
                { label: 'Pending Invoices', value: 96 },
                { label: "Today's Collected", value: '542' },
                { label: 'Yesterday Collected', value: '1,500' },
                { label: 'Renewed Today', value: 5 },
                { label: 'Renewed Yesterday', value: '1,203' },
                { label: 'Renewed This Month', value: '50,000' },
              ]}
            />
            
            <StatisticsPanel
              title="Complaint Statistics"
              items={[
                { label: 'Open', value: 0 },
                { label: 'Reopened', value: 0 },
                { label: 'Progress', value: 0 },
                { label: 'Resolved', value: 0 },
                { label: 'Closed', value: 0 },
                { label: 'Mine', value: 0 },
              ]}
            />
          </div>
          
          {/* Charts Grid - First Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Registrations - Line Chart */}
            <ChartPanel title="Registrations">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={registrationsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#cbd5e1'
                    }} 
                  />
                  <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartPanel>
            
            {/* Renewals - Bar Chart */}
            <ChartPanel title="Renewals">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={renewalsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#cbd5e1'
                    }} 
                  />
                  <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartPanel>
            
            {/* Expired - Bar Chart */}
            <ChartPanel title="Expired">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={expiredData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#cbd5e1'
                    }} 
                  />
                  <Bar dataKey="value" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartPanel>
          </div>
          
          {/* Charts Grid - Second Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Complaints - Doughnut Chart */}
            <ChartPanel title="Complaints">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={complaintsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {complaintsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#cbd5e1'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-2 justify-center mt-4">
                {complaintsData.map((item, index) => (
                  <div key={index} className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                    <span className="text-xs text-slate-400">{item.name}</span>
                  </div>
                ))}
              </div>
            </ChartPanel>
            
            {/* Online Users - Area Chart (spanning 2 columns) */}
            <ChartPanel title="Online Users" className="lg:col-span-2">
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={onlineUsersData}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="hour" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#cbd5e1'
                    }} 
                  />
                  <Area type="monotone" dataKey="users" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorUsers)" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartPanel>
          </div>
          
          {/* Charts Grid - Third Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Invoice Payments - Bar Chart */}
            <ChartPanel title="Invoice Payments">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={invoicePaymentsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#cbd5e1'
                    }} 
                  />
                  <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartPanel>
            
            {/* Online Payments - Stacked Bar Chart */}
            <ChartPanel title="Online Payments">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={onlinePaymentsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#cbd5e1'
                    }} 
                  />
                  <Legend 
                    wrapperStyle={{ color: '#cbd5e1' }}
                    iconType="rect"
                  />
                  <Bar dataKey="online" stackId="a" fill="#06b6d4" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="offline" stackId="a" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartPanel>
          </div>
        </motion.div>
        
        <Footer />
      </div>
    </div>
  );
}
