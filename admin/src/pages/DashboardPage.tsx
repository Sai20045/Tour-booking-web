import { CalendarCheck, Clock, IndianRupee, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { statsApi } from '../api/admin'
import BookingsTable from '../components/bookings/BookingsTable'
import BookingStatusChart from '../components/dashboard/BookingStatusChart'
import RevenueChart from '../components/dashboard/RevenueChart'
import StatCard from '../components/dashboard/StatCard'
import TopToursList from '../components/dashboard/TopToursList'
import Card from '../components/ui/Card'
import { ErrorBlock, LoadingBlock } from '../components/ui/LoadState'
import PageHeader from '../components/ui/PageHeader'
import { useApi } from '../hooks/useApi'
import { formatINRCompact } from '../utils/format'

export default function DashboardPage() {
  const { data: stats, error, isLoading, reload } = useApi(statsApi.get)

  return (
    <>
      <title>Dashboard | Your Trip Admin</title>
      <PageHeader title="Dashboard" description="Live overview of bookings and revenue across Your Trip." />

      {!stats ? (
        <Card>{isLoading ? <LoadingBlock /> : <ErrorBlock message={error ?? ''} onRetry={reload} />}</Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Revenue this month"
              value={formatINRCompact(stats.revenueThisMonth)}
              icon={IndianRupee}
              change={stats.revenueChange}
              hint="vs. last month"
            />
            <StatCard
              label="Bookings this month"
              value={String(stats.bookingsThisMonth)}
              icon={CalendarCheck}
              tone="emerald"
              change={stats.bookingsChange}
              hint="vs. last month"
            />
            <StatCard
              label="Customers"
              value={stats.totalCustomers.toLocaleString('en-IN')}
              icon={Users}
              tone="sky"
              hint={`${stats.newCustomersThisMonth} new this month`}
            />
            <StatCard
              label="Awaiting action"
              value={String(stats.pendingBookings)}
              icon={Clock}
              tone="amber"
              hint="pending bookings to confirm"
            />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            <div className="min-w-0 xl:col-span-2">
              <RevenueChart data={stats.monthly} />
            </div>
            <BookingStatusChart counts={stats.statusCounts} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            <Card
              className="xl:col-span-2"
              title="Recent bookings"
              action={
                <Link to="/bookings" className="text-xs font-bold text-brand-600 hover:underline">
                  View all
                </Link>
              }
            >
              {stats.recentBookings.length > 0 ? (
                <BookingsTable bookings={stats.recentBookings} compact />
              ) : (
                <p className="px-5 py-8 text-center text-sm text-muted">No bookings yet.</p>
              )}
            </Card>
            <TopToursList tours={stats.topTours} />
          </div>
        </>
      )}
    </>
  )
}
