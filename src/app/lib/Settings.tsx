'use client';

import { useState } from 'react';
import type { UserProfile } from './types';

interface SettingsProps {
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  onExitGroup?: (groupId: number) => void;
  onExitCommunity?: (communityId: number) => void;
  groups: { id: number; name: string }[];
  communities: { id: number; name: string }[];
}

type ModalType = 'profile' | 'notifications' | 'privacy' | 'help' | 'exit-group' | 'leave-community' | 'logout';

export function Settings({ profile, onUpdateProfile, onExitGroup, onExitCommunity, groups, communities }: SettingsProps) {
  const [showModal, setShowModal] = useState<ModalType | null>(null);
  const [editName, setEditName] = useState(profile.name);
  const [editPhone, setEditPhone] = useState(profile.phone);
  const [editAbout, setEditAbout] = useState(profile.about);
  const [exitGroupId, setExitGroupId] = useState<number | null>(null);
  const [leaveCommunityId, setLeaveCommunityId] = useState<number | null>(null);
  const [notifications, setNotifications] = useState({
    messages: true,
    groups: true,
    calls: true,
    preview: true,
  });
  const [privacy, setPrivacy] = useState({
    lastSeen: true,
    profilePhoto: true,
    status: 'contacts',
  });

  const handleSaveProfile = () => {
    onUpdateProfile({
      ...profile,
      name: editName,
      phone: editPhone,
      about: editAbout,
    });
    setShowModal(null);
  };

  const handleExitGroup = () => {
    if (exitGroupId && onExitGroup) {
      onExitGroup(exitGroupId);
    }
    setExitGroupId(null);
    setShowModal(null);
  };

  const handleLeaveCommunity = () => {
    if (leaveCommunityId && onExitCommunity) {
      onExitCommunity(leaveCommunityId);
    }
    setLeaveCommunityId(null);
    setShowModal(null);
  };

  const handleLogout = () => {
    window.location.reload();
  };

  const renderModal = () => {
    if (!showModal) return null;

    if (showModal === 'profile') {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(null)} />
          <div className="relative bg-[#202C33] rounded-lg w-full max-w-md mx-4 p-4">
            <h2 className="text-lg font-semibold text-white mb-4">Edit Profile</h2>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-3 mb-3 bg-[#111B21] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A884]"
            />
            <input
              type="tel"
              value={editPhone}
              onChange={(e) => setEditPhone(e.target.value)}
              placeholder="Phone number"
              className="w-full px-4 py-3 mb-3 bg-[#111B21] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A884]"
            />
            <textarea
              value={editAbout}
              onChange={(e) => setEditAbout(e.target.value)}
              placeholder="About"
              className="w-full px-4 py-3 mb-3 bg-[#111B21] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A884] resize-none"
              rows={2}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(null)}
                className="flex-1 py-3 text-white border border-[#2F3C43] rounded-lg hover:bg-[#2F3C43] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="flex-1 py-3 bg-[#00A884] text-white rounded-lg hover:bg-[#00A884]/90 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (showModal === 'notifications') {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(null)} />
          <div className="relative bg-[#202C33] rounded-lg w-full max-w-md mx-4 p-4">
            <h2 className="text-lg font-semibold text-white mb-4">Notifications</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-white">Message notifications</span>
                <input
                  type="checkbox"
                  checked={notifications.messages}
                  onChange={(e) => setNotifications(prev => ({ ...prev, messages: e.target.checked }))}
                  className="w-5 h-5 accent-[#00A884]"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-white">Group notifications</span>
                <input
                  type="checkbox"
                  checked={notifications.groups}
                  onChange={(e) => setNotifications(prev => ({ ...prev, groups: e.target.checked }))}
                  className="w-5 h-5 accent-[#00A884]"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-white">Call ringtones</span>
                <input
                  type="checkbox"
                  checked={notifications.calls}
                  onChange={(e) => setNotifications(prev => ({ ...prev, calls: e.target.checked }))}
                  className="w-5 h-5 accent-[#00A884]"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-white">Show preview</span>
                <input
                  type="checkbox"
                  checked={notifications.preview}
                  onChange={(e) => setNotifications(prev => ({ ...prev, preview: e.target.checked }))}
                  className="w-5 h-5 accent-[#00A884]"
                />
              </label>
            </div>
            <button
              onClick={() => setShowModal(null)}
              className="w-full mt-4 py-3 bg-[#00A884] text-white rounded-lg hover:bg-[#00A884]/90 transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      );
    }

    if (showModal === 'privacy') {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(null)} />
          <div className="relative bg-[#202C33] rounded-lg w-full max-w-md mx-4 p-4">
            <h2 className="text-lg font-semibold text-white mb-4">Privacy</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-white">Last seen</span>
                <input
                  type="checkbox"
                  checked={privacy.lastSeen}
                  onChange={(e) => setPrivacy(prev => ({ ...prev, lastSeen: e.target.checked }))}
                  className="w-5 h-5 accent-[#00A884]"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-white">Profile photo</span>
                <input
                  type="checkbox"
                  checked={privacy.profilePhoto}
                  onChange={(e) => setPrivacy(prev => ({ ...prev, profilePhoto: e.target.checked }))}
                  className="w-5 h-5 accent-[#00A884]"
                />
              </label>
              <div className="flex items-center justify-between">
                <span className="text-white">Status</span>
                <select
                  value={privacy.status}
                  onChange={(e) => setPrivacy(prev => ({ ...prev, status: e.target.value }))}
                  className="px-3 py-2 bg-[#111B21] text-white rounded-lg focus:outline-none"
                >
                  <option value="everyone">Everyone</option>
                  <option value="contacts">My contacts</option>
                  <option value="none">Nobody</option>
                </select>
              </div>
            </div>
            <button
              onClick={() => setShowModal(null)}
              className="w-full mt-4 py-3 bg-[#00A884] text-white rounded-lg hover:bg-[#00A884]/90 transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      );
    }

    if (showModal === 'help') {
      const helpMessage = "Hi, I need help with ChatFlow app.\n\nName: " + profile.name + "\nPhone: " + profile.phone;
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(null)} />
          <div className="relative bg-[#202C33] rounded-lg w-full max-w-md mx-4 p-4">
            <h2 className="text-lg font-semibold text-white mb-4">Help & Support</h2>
            <div className="space-y-3 mb-4">
              <button className="w-full p-3 text-left text-white bg-[#111B21] rounded-lg hover:bg-[#2F3C43] transition-colors">
                <span className="font-medium">FAQ</span>
                <p className="text-sm text-[#667781]">Frequently asked questions</p>
              </button>
              <button className="w-full p-3 text-left text-white bg-[#111B21] rounded-lg hover:bg-[#2F3C43] transition-colors">
                <span className="font-medium">Contact Support</span>
                <p className="text-sm text-[#667781]">Get help from our team</p>
              </button>
              <button 
                onClick={() => {
                  window.open("mailto:support@chatflow.app?subject=ChatFlow Help&body=" + encodeURIComponent(helpMessage), '_blank');
                }}
                className="w-full p-3 text-left text-white bg-[#111B21] rounded-lg hover:bg-[#2F3C43] transition-colors"
              >
                <span className="font-medium">Email Us</span>
                <p className="text-sm text-[#667781]">support@chatflow.app</p>
              </button>
            </div>
            <button
              onClick={() => setShowModal(null)}
              className="w-full py-3 text-white border border-[#2F3C43] rounded-lg hover:bg-[#2F3C43] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      );
    }

    if (showModal === 'exit-group') {
      const group = groups.find(g => g.id === exitGroupId);
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setExitGroupId(null)} />
          <div className="relative bg-[#202C33] rounded-lg w-full max-w-md mx-4 p-4">
            <h2 className="text-lg font-semibold text-white mb-2">Exit Group</h2>
            <p className="text-[#667781] mb-4">Are you sure you want to exit &quot;{group?.name}&quot;?</p>
            <div className="flex gap-3">
              <button
                onClick={() => setExitGroupId(null)}
                className="flex-1 py-3 text-white border border-[#2F3C43] rounded-lg hover:bg-[#2F3C43] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleExitGroup}
                className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (showModal === 'leave-community') {
      const community = communities.find(c => c.id === leaveCommunityId);
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setLeaveCommunityId(null)} />
          <div className="relative bg-[#202C33] rounded-lg w-full max-w-md mx-4 p-4">
            <h2 className="text-lg font-semibold text-white mb-2">Leave Community</h2>
            <p className="text-[#667781] mb-4">Are you sure you want to leave &quot;{community?.name}&quot;?</p>
            <div className="flex gap-3">
              <button
                onClick={() => setLeaveCommunityId(null)}
                className="flex-1 py-3 text-white border border-[#2F3C43] rounded-lg hover:bg-[#2F3C43] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLeaveCommunity}
                className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Leave
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (showModal === 'logout') {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(null)} />
          <div className="relative bg-[#202C33] rounded-lg w-full max-w-md mx-4 p-4">
            <h2 className="text-lg font-semibold text-white mb-2">Log Out</h2>
            <p className="text-[#667781] mb-4">Are you sure you want to log out?</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(null)}
                className="flex-1 py-3 text-white border border-[#2F3C43] rounded-lg hover:bg-[#2F3C43] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
      {renderModal()}
      
      <div className="flex flex-col items-center mb-6">
        <div className="w-24 h-24 rounded-full bg-[#00A884] flex items-center justify-center text-white text-3xl font-bold mb-3">
          {profile.name.charAt(0).toUpperCase()}
        </div>
        <h2 className="text-xl font-semibold text-white">{profile.name}</h2>
        <p className="text-sm text-[#667781]">{profile.phone}</p>
        <button
          onClick={() => setShowModal('profile')}
          className="mt-2 px-4 py-1.5 text-sm text-[#00A884] border border-[#00A884] rounded-full hover:bg-[#00A884]/10 transition-colors"
        >
          Edit Profile
        </button>
      </div>

      <div className="space-y-4">
        <div className="bg-[#202C33] rounded-lg p-4">
          <h3 className="text-[#8696A1] text-sm mb-3">Account</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white">{profile.name}</span>
              <span className="text-xs text-[#667781]">Name</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white">{profile.phone}</span>
              <span className="text-xs text-[#667781]">Phone</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white">{profile.about || 'Hey there! I am using ChatFlow'}</span>
              <span className="text-xs text-[#667781]">About</span>
            </div>
          </div>
        </div>

        <div className="bg-[#202C33] rounded-lg p-4">
          <h3 className="text-[#8696A1] text-sm mb-3">Settings</h3>
          <div className="space-y-2">
            <button 
              onClick={() => setShowModal('notifications')}
              className="flex items-center justify-between w-full p-2 text-white hover:bg-[#2F3C43] rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.659 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span>Notifications</span>
              </div>
              <svg className="w-5 h-5 text-[#667781]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button 
              onClick={() => setShowModal('privacy')}
              className="flex items-center justify-between w-full p-2 text-white hover:bg-[#2F3C43] rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Privacy</span>
              </div>
              <svg className="w-5 h-5 text-[#667781]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button 
              onClick={() => setShowModal('help')}
              className="flex items-center justify-between w-full p-2 text-white hover:bg-[#2F3C43] rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Help</span>
              </div>
              <svg className="w-5 h-5 text-[#667781]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {groups.length > 0 && (
          <div className="bg-[#202C33] rounded-lg p-4">
            <h3 className="text-[#8696A1] text-sm mb-3">My Groups</h3>
            <div className="space-y-2">
              {groups.map(group => (
                <div key={group.id} className="flex items-center justify-between">
                  <span className="text-white truncate">{group.name}</span>
                  <button
                    onClick={() => {
                      setExitGroupId(group.id);
                      setShowModal('exit-group');
                    }}
                    className="text-xs text-red-500 hover:underline"
                  >
                    Exit
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {communities.length > 0 && (
          <div className="bg-[#202C33] rounded-lg p-4">
            <h3 className="text-[#8696A1] text-sm mb-3">My Communities</h3>
            <div className="space-y-2">
              {communities.map(community => (
                <div key={community.id} className="flex items-center justify-between">
                  <span className="text-white truncate">{community.name}</span>
                  <button
                    onClick={() => {
                      setLeaveCommunityId(community.id);
                      setShowModal('leave-community');
                    }}
                    className="text-xs text-red-500 hover:underline"
                  >
                    Leave
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-[#202C33] rounded-lg p-4">
          <button 
            onClick={() => setShowModal('logout')}
            className="flex items-center gap-3 w-full p-2 text-red-500 hover:bg-[#2F3C43] rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}
