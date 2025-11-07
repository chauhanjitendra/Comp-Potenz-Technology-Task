import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { fetchUserById } from "../api/api";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(user || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      // if user has id, fetch complete profile
      if (user.id) {
        try {
          setLoading(true);
          const res = await fetchUserById(user.id);
          setProfile(res.data);
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      } else {
        setProfile(user);
      }
    };
    load();
  }, [user]);

  if (!profile) return <p className="p-6">No profile data available.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-5xl font-semibold mb-4">My Profile</h2>
      {loading ? (
        <p>Loading profile...</p>
      ) : (
        <div className="bg-white rounded shadow p-6">
          {profile.image && (
            <img src={profile.image} alt="avatar" className="w-[250px] h-[250px] rounded-full mb-4" />
          )}
          <p><strong>Name:</strong> {profile.firstName || profile.name || profile.username}</p>
          {profile.lastName && <p><strong>Last name:</strong> {profile.lastName}</p>}
          {profile.email && <p><strong>Email:</strong> {profile.email}</p>}
          {profile.phone && <p><strong>Phone:</strong> {profile.phone}</p>}
          {profile.address && (
            <p><strong>Address:</strong> {profile.address.address}, {profile.address.city}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Profile;
