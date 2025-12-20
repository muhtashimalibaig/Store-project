import { X, Mail, User } from "lucide-react";

interface IProfileModelProps {
  onClose?: () => void;
}
const ProfileModel = ({ onClose }: IProfileModelProps) => {
  // Dummy Data
  const profile = {
    fullName: "Muhtashim Baig",
    username: "muhtashim_dev",
    email: "muhtashim@gmail.com",
    progress: 72, // profile completion %
  };

  return (
    <>
      {/* Overlay */}
      <div className='fixed inset-0 bg-black/50 z-40'></div>

      {/* Profile Modal */}
      <div className='fixed inset-0 flex items-center justify-center z-50 px-4'>
        <div className='w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 relative'>
          {/* Close Button */}
          <button className='absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full' onClick={onClose}>
            <X size={20} />
          </button>

          {/* Avatar */}
          <div className='flex flex-col items-center'>
            <img
              src='https://i.pravatar.cc/120'
              alt='profile'
              className='w-24 h-24 rounded-full border-4 border-gray-200'
            />

            <h2 className='text-xl font-semibold mt-3'>{profile.fullName}</h2>
            <p className='text-gray-500'>@{profile.username}</p>
          </div>

          {/* Info */}
          <div className='mt-6 space-y-4'>
            <div className='flex items-center gap-3 bg-gray-100 p-3 rounded-xl'>
              <Mail size={18} className='text-gray-600' />
              <span className='text-sm'>{profile.email}</span>
            </div>

            <div className='flex items-center gap-3 bg-gray-100 p-3 rounded-xl'>
              <User size={18} className='text-gray-600' />
              <span className='text-sm'>Profile Status</span>
            </div>
          </div>

          {/* Progress */}
          <div className='mt-6'>
            <div className='flex justify-between mb-2 text-sm font-medium'>
              <span>Profile Completion</span>
              <span>{profile.progress}%</span>
            </div>

            <div className='w-full h-3 bg-gray-200 rounded-full overflow-hidden'>
              <div
                className='h-full bg-black transition-all'
                style={{ width: `${profile.progress}%` }}></div>
            </div>
          </div>

          {/* Action */}
          <button className='mt-6 w-full py-3 bg-black text-white rounded-xl hover:bg-gray-900 transition'>
            Edit Profile
          </button>
        </div>
      </div>
    </>
  );
};

export default ProfileModel;
