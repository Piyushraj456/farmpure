import React from 'react';
import useUserData from '../hooks/useUserData';

const UserCard = () => {
  const { userData, loading, error } = useUserData();

  return (
    <div className='flex flex-col md:w-96 w-full border-2 shadow-xl p-2 h-auto md:h-[450px] rounded-lg'>
      <div className='image flex items-center justify-center'>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png?20150327203541"
          alt="User Avatar"
          className='w-32 h-32 md:w-40 md:h-40 rounded-full m-2'
        />
      </div>
      <div className='flex flex-col text-center font-semibold gap-3'>
        <p className='text-xl'>{userData?.fullName}</p>
        <p className='text-gray-500 font-normal mb-2'>{userData?.email}</p>
      </div>

      <div className='feature text-center'>
        <div className='m-1 bg-[#bef4c9] hover:bg-green-900 hover:text-white font-bold text-black p-2'>
          Dashboard
        </div>
        <div className='m-1 bg-[#bef4c9] hover:bg-green-900 hover:text-white font-bold text-black p-2'>
          Edit Account
        </div>
        <div className='m-1 bg-[#bef4c9] hover:bg-green-900 hover:text-white font-bold text-black p-2'>
          Message
        </div>
        <div className='m-1 bg-[#bef4c9] hover:bg-green-900 hover:text-white font-bold text-black p-2'>
          Order History
        </div>
      </div>
    </div>
  );
};

export default UserCard;
