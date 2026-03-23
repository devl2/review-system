import React, { useState } from 'react';
import './ProfileTab.css'

const initialProfile = {
  fullName: 'keks',
  email: 'keks@keksik.com',
  specialization: 'CSGO',
  location: 'Novosib, RU',
  bio: 'hello, i keks, i up 10 level faseit',
  tg: '@keks',
  vk: 'keksik_10lvl_wow'
};

function ProfileTab() {
  const [profile, setProfile] = useState(initialProfile);
  const [editProfile, setEditProfile] = useState(initialProfile);

  const handleChange = e => {
    const { name, value } = e.target;
    setEditProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = e => {
    e.preventDefault();
    setProfile(editProfile);
    alert('Профиль сохранён!');
  };

  const handleCancel = () => {
    setEditProfile(profile);
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img
          src="https://ui-avatars.com/api/?name=ke+s&background=ddd&color=333&size=80"
          alt="Avatar"
          className="profile-avatar"
        />
        <div>
          <h2>{profile.fullName}</h2>
          <div className="profile-role">top player in the world</div>
        </div>
      </div>
      <form className="profile-form" onSubmit={handleSave}>
        <div className="profile-row">
          <div className="profile-field">
            <label>Full Name</label>
            <input name="fullName" value={editProfile.fullName} onChange={handleChange} />
          </div>
          <div className="profile-field">
            <label>Email</label>
            <input name="email" value={editProfile.email} onChange={handleChange} />
          </div>
        </div>
        <div className="profile-row">
          <div className="profile-field">
            <label>Specialization</label>
            <input name="specialization" value={editProfile.specialization} onChange={handleChange} />
          </div>
          <div className="profile-field">
            <label>Location</label>
            <input name="location" value={editProfile.location} onChange={handleChange} />
          </div>
        </div>
        <div className="profile-field">
          <label>Bio</label>
          <textarea
            name="bio"
            value={editProfile.bio}
            onChange={handleChange}
            rows={3}
          />
        </div>
        <div className="profile-field">
          <label>Social Links</label>
          <div className="profile-social">
            <input
              name="telegram"
              placeholder="telegram"
              value={editProfile.telegram}
              onChange={handleChange}
              style={{ marginBottom: 8 }}
            />
            <input
              name="vk"
              placeholder="vk"
              value={editProfile.linkedin}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="profile-actions">
          <button type="submit" className="save-btn">Save Changes</button>
          <button type="button" className="cancel-btn" onClick={handleCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default ProfileTab;
