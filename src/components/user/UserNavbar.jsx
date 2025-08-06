import React, { useState, useEffect } from "react";
import { IoIosSearch } from "react-icons/io";
import { useUser } from "../context/userContext";
import SubNavbar from "../SubNavbar";
import { Link } from "react-router-dom";
import {
  IoCartOutline,
  IoNotificationsOutline,
  IoPersonCircle,
} from "react-icons/io5";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { db } from '../../firebase'; 
import { doc, getDoc } from 'firebase/firestore';
import { useNavigate } from "react-router-dom";
import { AiOutlineLogout } from "react-icons/ai";
import SearchDropdown from "./SearchDropdown";
import { useCart } from "../context/CartContext";

const UserNavbar = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { user, userDetails, loading } = useUser();
  const [userData, setUserData] = useState(null);
  const [isAvatarDropdownOpen, setIsAvatarDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const { cartItems,cartItemCount} = useCart(); 


 
 

  useEffect(() => {
    const fetchUserData = async () => {
      if (user === null || user === undefined || user.uid === null || user.uid === undefined) {
        console.log("User UID not available");
        return;
      }

      const userDoc = doc(db, 'users', user.uid);
      try {
        const userSnapshot = await getDoc(userDoc);
        if (userSnapshot.exists()) {
          // console.log("User data found:", userSnapshot.data());
          setUserData(userSnapshot.data());
        } else {
          console.log("No such user document!");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        if (error instanceof Error) {
          console.error("Error message:", error.message);
          console.error("Error stack:", error.stack);
        }
      }
    };

    fetchUserData();
  }, [user]);

  if (loading) {
    return <div>Loading...</div>;
  }

  const toggleAvatarDropdown = () => {
    setIsAvatarDropdownOpen(!isAvatarDropdownOpen);
  };

  const handleLogout = () => {
    const auth = getAuth();
    signOut(auth)
      .then(() => {
        console.log("User signed out");

        navigate("/");
      })
      .catch((error) => {
        console.error("Error signing out: ", error);
      });
  };

  const toggleMobileNav = () => {
    setMobileNavOpen(!mobileNavOpen);
  };

  return (
    <section className="bg-green-200">
      <nav className="flex justify-between p-4 px-4">
        <div className="flex justify-between items-center w-full">
          <div className="xl:w-1/3">
            <a className="block max-w-max" href="#">
              <h1 className="text-2xl font-bold">FarmPure user</h1>
            </a>
          </div>
          <div className="hidden xl:block xl:w-1/3 relative">
            <input
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
              type="text"
              placeholder="Search here"
              className="w-[500px] pl-10 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-0"
            />

            <IoIosSearch className="absolute left-3 top-1/2 text-2xl transform -translate-y-1/2 text-gray-500" />
            <button className=" absolute right-10 top-2 inline-block py-2 px-4 text-sm leading-5 text-green-50 bg-green-500 hover:bg-green-600 font-medium focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 rounded-full">
              Search
            </button>
            <SearchDropdown searchTerm={searchTerm}  setSearchTerm={setSearchTerm} />
          </div>
          <div className="hidden xl:block xl:w-1/3">
            <div className="flex items-center justify-end gap-3">
              <a
                className="inline-block py-2 px-2  leading-5 text-2xl text-green-50 bg-green-500 hover:bg-green-600 font-medium focus:ring-2 focus:ring-green-500 focus:ring-opacity-50  rounded-full"
                href="#"
              >
                <IoNotificationsOutline />
              </a>
              <Link to={"/dashboard/cart"}
                className="inline-block py-2 px-2  leading-5 text-2xl text-green-50 bg-green-500 hover:bg-green-600 font-medium focus:ring-2 focus:ring-green-500 focus:ring-opacity-50  rounded-full"
               
              >
                <IoCartOutline />
                <span className="absolute top-4 right-16 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                {cartItemCount}
    </span>
              </Link>
              <button
                className="inline-block leading-5 text-4xl bg-slate-400 text-green-50 focus:ring-opacity-50 rounded-full"
                onClick={toggleAvatarDropdown}
              >
                <IoPersonCircle />
              </button>

              {isAvatarDropdownOpen && userData && (
                <div className="absolute right-0 top-16 w-48 bg-white shadow-lg rounded-md">
                  <p className="block px-4 py-2 text-gray-800 border-b-2">
                    Hi, {userData.fullName}
                    
                  </p>
                  <Link
      to={userData.accountType === 'seller' ? "/dashboard/shopaccount" : "/dashboard/userprofile"}
      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
    >
                    <IoPersonCircle className="inline-block mr-2 text-green-500 text-2xl" />
                    Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 rounded-md text-gray-800 text-left hover:bg-red-300"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        <button
          onClick={toggleMobileNav}
          className="navbar-burger self-center xl:hidden "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 32 32"
          >
            <path
              className="text-coolGray-500"
              d="M7 12H25C25.2652 12 25.5196 11.8946 25.7071 11.7071C25.8946 11.5196 26 11.2652 26 11C26 10.7348 25.8946 10.4804 25.7071 10.2929C25.5196 10.1054 25.2652 10 25 10H7C6.73478 10 6.48043 10.1054 6.29289 10.2929C6.10536 10.4804 6 10.7348 6 11C6 11.2652 6.10536 11.5196 6.29289 11.7071C6.48043 11.8946 6.73478 12 7 12ZM25 15H7C6.73478 15 6.48043 15.1054 6.29289 15.2929C6.10536 15.4804 6 15.7348 6 16C6 16.2652 6.10536 16.5196 6.29289 16.7071C6.48043 16.8946 6.73478 17 7 17H25C25.2652 17 25.5196 16.8946 25.7071 16.7071C25.8946 16.5196 26 16.2652 26 16C26 15.7348 25.8946 15.4804 25.7071 15.2929C25.5196 15.1054 25.2652 15 25 15ZM25 20H7C6.73478 20 6.48043 20.1054 6.29289 20.2929C6.10536 20.4804 6 20.7348 6 21C6 21.2652 6.10536 21.5196 6.29289 21.7071C6.48043 21.8946 6.73478 22 7 22H25C25.2652 22 25.5196 21.8946 25.7071 21.7071C25.8946 21.5196 26 21.2652 26 21C26 20.7348 25.8946 20.4804 25.7071 20.2929C25.5196 20.1054 25.2652 20 25 20Z"
            />
          </svg>
        </button>
      </nav>
      <div className="hidden xl:block">
        <SubNavbar />
      </div>
      {mobileNavOpen && (
        <div className="navbar-menu fixed top-0 left-0 z-50 w-full h-full bg-coolGray-900 bg-opacity-50">
          <div className="fixed top-0 left-0 bottom-0 w-full  max-w-xs bg-white">
            <nav className="relative p-6 h-full overflow-y-auto">
              <div className="flex flex-col justify-between h-full">
                <a className="inline-block" href="#">
                  <h1 className="text-2xl font-bold">FarmPure</h1>
                </a>

                {user && (
                  <div className="flex items-center justify-around">
                    <Link   to={userData.accountType === 'seller' ? "/dashboard/shopaccount" : "/dashboard/userprofile"}
                    className="inline-block leading-5 text-4xl bg-slate-400 text-green-50 focus:ring-opacity-50 rounded-full">
                      <IoPersonCircle />
                    </Link>
                    <div className="flex flex-col">
                      <p href="/dashboard/userprofile">
                        {userData?.fullName}
                      </p>
                      <p>{user?.email}</p>
                    </div>
                  </div>
                )}

                <div className="xl:hidden w-full relative ">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search here"
                    className="w-full pl-10 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-0"
                  />
                  <IoIosSearch className="absolute left-3 top-1/2 text-2xl transform -translate-y-1/2 text-gray-500" />
                  <button className="absolute right-3 top-2 inline-block py-2 px-4 text-sm leading-5 text-green-50 bg-green-500 hover:bg-green-600 font-medium focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 rounded-full">
                    Search
                  </button>
                  <SearchDropdown searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                </div>
                <ul className="py-6">
                  <li>
                    <Link
                      className="block py-3 px-4 text-coolGray-500 hover:text-coolGray-900 font-medium hover:bg-coolGray-50 rounded-md"
                      to={userData ? "/dashboard/products" : "/products"}
                    >
                      Product
                    </Link>
                  </li>
                  <li>
                    <a
                      className="block py-3 px-4 text-coolGray-500 hover:text-coolGray-900 font-medium hover:bg-coolGray-50 rounded-md"
                      href="#"
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      className="block py-3 px-4 text-coolGray-500 hover:text-coolGray-900 font-medium hover:bg-coolGray-50 rounded-md"
                      href="#"
                    >
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a
                      className="block py-3 px-4 text-coolGray-500 hover:text-coolGray-900 font-medium hover:bg-coolGray-50 rounded-md"
                      href="#"
                    >
                      Resources
                    </a>
                  </li>
                </ul>
                <div className="flex flex-wrap flex-row gap-5">
                  <div>
                    <Link
                      className="inline-block py-2 px-2  leading-5 text-2xl text-green-50 bg-green-500 hover:bg-green-600 font-medium focus:ring-2 focus:ring-green-500 focus:ring-opacity-50  rounded-full"
                      to={"/dashboard/cart"}
                    >
                      <IoCartOutline />
                      <span className="absolute bottom-14 left-11 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
    {cartItemCount}
    </span>
                    </Link>
                  </div>
                  <div>
                    <a
                      className="inline-block py-2 px-2  leading-5 text-2xl text-green-50 bg-green-500 hover:bg-green-600 font-medium focus:ring-2 focus:ring-green-500 focus:ring-opacity-50  rounded-full"
                      href="#"
                    >
                      <IoNotificationsOutline />
                    </a>
                  </div>

                  <div>
                    <button
                      className="inline-block py-2 px-2  leading-5 text-2xl text-slate-800 bg-red-300 hover:bg-red-500 font-medium focus:ring-2 focus:ring-red-700 focus:ring-opacity-50  rounded-full"
                      onClick={handleLogout}
                    >
                      <AiOutlineLogout />
                    </button>
                  </div>
                </div>
              </div>
            </nav>
            <button
              onClick={toggleMobileNav}
              className="navbar-close absolute top-5 p-4 right-3"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.94004 6L11.14 1.80667C11.2656 1.68106 11.2551 1.47719 11.1295 1.35158C11.0039 1.22598 10.799 1.21546 10.6734 1.34007L6.47404 5.53333L2.2747 1.34007C2.1491 1.21546 1.94419 1.22598 1.81859 1.35158C1.693 1.47719 1.68247 1.68106 1.80809 1.80667L6.00809 6L1.80809 10.1933C1.68247 10.3189 1.693 10.5228 1.81859 10.6484C1.94419 10.774 2.1491 10.7645 2.2747 10.6399L6.47404 6.44667L10.6734 10.6399C10.799 10.7645 11.0039 10.774 11.1295 10.6484C11.2551 10.5228 11.2656 10.3189 11.14 10.1933L6.94004 6Z"
                  fill="#2C3E50"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default UserNavbar;
