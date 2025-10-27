import { useEffect, useState } from 'react'
import { api } from '../../services/api'
import toast from 'react-hot-toast'

const TrainerProfile = () => {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState({ trainer: {}, classes: [], upcomingSchedule: [] })

  useEffect(() => { fetchProfile() }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const res = await api.get('/admin/trainer/profile')
      setData(res.data)
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to load trainer profile')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        {data.trainer.profile_picture_url ? (
          <img src={data.trainer.profile_picture_url} alt={data.trainer.name} className="h-16 w-16 rounded-full" />
        ) : (
          <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center">
            <span className="text-xl font-medium text-primary-600">{data.trainer.name?.charAt(0)}</span>
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Trainer Profile</h1>
          <p className="text-gray-600">{data.trainer.name} · {data.trainer.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Assigned Classes</h3>
          {data.classes.length === 0 ? (
            <p className="text-gray-600">No classes assigned</p>
          ) : (
            <div className="space-y-2">
              {data.classes.map(c => (
                <div key={c.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{c.name}</p>
                    <p className="text-sm text-gray-600 capitalize">{c.type}</p>
                  </div>
                  <span className="text-sm text-gray-700">Upcoming: {c.upcoming_sessions}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Schedule</h3>
          {data.upcomingSchedule.length === 0 ? (
            <p className="text-gray-600">No upcoming sessions</p>
          ) : (
            <div className="space-y-2">
              {data.upcomingSchedule.map(s => (
                <div key={s.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{s.slot_name}</p>
                    <p className="text-sm text-gray-600">{new Date(s.date).toLocaleDateString()} · {s.start_time}-{s.end_time}</p>
                  </div>
                  <span className="text-sm text-gray-700 capitalize">{s.type}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TrainerProfile


