import { useMemo, useState } from 'react'
import { customersApi } from '../api/admin'
import Card from '../components/ui/Card'
import EmptyState from '../components/ui/EmptyState'
import { ErrorBlock, LoadingBlock } from '../components/ui/LoadState'
import PageHeader from '../components/ui/PageHeader'
import SearchInput from '../components/ui/SearchInput'
import { useApi } from '../hooks/useApi'
import { formatDate, formatINR } from '../utils/format'


// Everyone who has sent a booking request, grouped by email address.
export default function CustomersPage() {
  const { data, error, isLoading, reload } = useApi(customersApi.list)
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (data ?? []).filter((c) => !q || [c.name, c.email, c.phone].some((v) => v.toLowerCase().includes(q)))
  }, [data, query])

  return (
    <>
      <title>Customers | Your Trip Admin</title>
      <PageHeader title="Customers" description="Everyone who has booked, grouped by email address." />
      <Card>
        <div className="border-b border-slate-100 p-4">
          <SearchInput
            value={query}
            onChange={setQuery}
            label="Search customers"
            placeholder="Search name, email or phone"
            className="sm:max-w-sm"
          />
        </div>
        {!data ? (
          isLoading ? <LoadingBlock /> : <ErrorBlock message={error ?? ''} onRetry={reload} />
        ) : visible.length === 0 ? (
          <EmptyState title="No customers found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">Phone</th>
                  <th scope="col" className="text-right">Bookings</th>
                  <th scope="col" className="text-right">Total spent</th>
                  <th scope="col">Last booked</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((customer) => (
                  <tr key={customer.email}>
                    <td>
                      <p className="font-bold text-ink">{customer.name}</p>
                      <p className="text-[11px] font-medium text-muted">{customer.email}</p>
                    </td>
                    <td className="whitespace-nowrap">{customer.phone}</td>
                    <td className="text-right">{customer.bookings}</td>
                    <td className="text-right font-bold whitespace-nowrap">{formatINR(customer.totalSpent)}</td>
                    <td className="whitespace-nowrap">{formatDate(customer.lastBookedOn)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="border-t border-slate-100 px-5 py-3.5 text-xs font-medium text-muted">
          {visible.length} of {data?.length ?? 0} customers · Total spent excludes cancelled bookings.
        </p>
      </Card>
    </>
  )
}
