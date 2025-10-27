import { useEffect, useState } from 'react'
import { api } from '../../services/api'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

const Profile = () => {
  const { user, updateProfile } = useAuth()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [profile, setProfile] = useState({ user: {}, workouts: [], attendance: {} })
  const [form, setForm] = useState({ name: '', email: '' })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const res = await api.get('/users/me/profile')
      setProfile(res.data)
      setForm({ name: res.data.user.name || '', email: res.data.user.email || '' })
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      toast.error('Name and email are required')
      return
    }
    setSaving(true)
    const res = await updateProfile({ name: form.name.trim(), email: form.email.trim() })
    setSaving(false)
    if (res.success) {
      toast.success('Profile updated')
      fetchProfile()
    } else {
      toast.error(res.message)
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
        {profile.user.profile_picture_url ? (
          <img src={profile.user.profile_picture_url} alt={profile.user.name} className="h-16 w-16 rounded-full" />
        ) : (
          <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center">
            <span className="text-xl font-medium text-primary-600">{profile.user.name?.charAt(0)}</span>
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600">Member since {new Date(profile.user.created_at).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Edit Details</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Name</label>
              <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="label">Email</label>
              <input type="email" className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <button disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Attendance</h3>
          <p className="text-gray-700">Attended: {profile.attendance?.attended || 0}</p>
          <p className="text-gray-700">No Shows: {profile.attendance?.no_show || 0}</p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Workouts</h3>
        {profile.workouts.length === 0 ? (
          <p className="text-gray-600">No workouts yet</p>
        ) : (
          <div className="space-y-2">
            {profile.workouts.map(w => (
              <div key={w.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium capitalize">{w.type}</p>
                  <p className="text-sm text-gray-600">{new Date(w.date).toLocaleDateString()}</p>
                </div>
                {w.duration ? <span className="text-sm text-gray-700">{w.duration} min</span> : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile


