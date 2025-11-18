import { useEffect, useState } from 'react';
import api from '../api/axios.js';
import { useAuth } from '../contexts/AuthContext.jsx';

function ProfilePage() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({
    name: '',
    allergies: '',
    medications: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // For now, only patient has /patient/profile, providers could be extended similarly
        if (user.role === 'patient') {
          const res = await api.get('/patient/profile');
          setForm({
            name: res.data.name || '',
            allergies: res.data.allergies || '',
            medications: res.data.medications || '',
          });
        } else {
          setForm({
            name: user.name || '',
            allergies: user.allergies || '',
            medications: user.medications || '',
          });
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);
    try {
      if (user.role === 'patient') {
        const res = await api.put('/patient/profile', form);
        // Update auth context with new name/allergies/medications
        login({ user: { ...user, ...res.data }, token: localStorage.getItem('hw_auth') ? JSON.parse(localStorage.getItem('hw_auth')).token : null });
      }
      setSuccess('Profile updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="page">Loading profile...</div>;
  }

  return (
    <div className="page">
      <div className="card">
        <h2>Profile</h2>
        <form className="form" onSubmit={handleSave}>
          <label>
            Name
            <input type="text" value={form.name} onChange={handleChange('name')} />
          </label>
          <label>
            Allergies
            <textarea
              rows={3}
              value={form.allergies}
              onChange={handleChange('allergies')}
            />
          </label>
          <label>
            Medications
            <textarea
              rows={3}
              value={form.medications}
              onChange={handleChange('medications')}
            />
          </label>
          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProfilePage;


