import { Link, NavLink, Outlet } from "react-router-dom";
import "./LayoutDefault.scss";
import { getCookie } from "../../helpers/cookie";
import { useSelector } from "react-redux";
import Logo from "../../pictures/coding_302383.png";
import { IoIosLogIn, IoIosPersonAdd } from "react-icons/io";
import { CiLogout } from "react-icons/ci";
import Toggle from "../../components/Toggle";
import { Disclosure, Transition } from "@headlessui/react";
import { HiMenu, HiOutlineX } from "react-icons/hi";

function LayoutDefault() {
  const token = getCookie("token");
  const isLogin = useSelector((state) => state.loginReducer);

  return (
    <>
      <div className="flex flex-col min-h-screen dark:bg-gray-900 dark:text-white trans-darkmode">
        <Disclosure
          as="nav"
          className="sticky top-0 left-0 w-full bg-white dark:bg-gray-900 dark:text-white text-gray-900 trans-darkmode "
        >
          {({ open }) => (
            <>
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900  trans-darkmode">
                <div className="header">
                  {/* Logo */}
                  <div className="flex-shrink-0 flex items-center">
                    <Link to="/" className="flex items-center">
                      <img src={Logo} alt="Logo" className="w-10 h-10" />
                      <span className="ml-2 text-xl text-blue-400 font-medium">
                        Quiz Dev
                      </span>
                    </Link>
                  </div>

                  {/* Menu desktop */}
                  <div className="hidden md:flex space-x-6">
                    <NavLink to="/" className="hover:text-blue-400">
                      Home
                    </NavLink>
                    {token && (
                      <>
                        <NavLink to="/topic" className="hover:text-blue-400">
                          Topic
                        </NavLink>
                        <NavLink to="/answers" className="hover:text-blue-400">
                          Answers
                        </NavLink>
                      </>
                    )}
                  </div>

                  {/* Toggle Dark mode + Auth buttons */}
                  <div className="hidden md:flex items-center gap-5">
                    <Toggle />
                    {token ? (
                      <NavLink
                        to="/logout"
                        className="btn-all flex items-center"
                      >
                        <CiLogout className="mr-1" /> Logout
                      </NavLink>
                    ) : (
                      <>
                        <NavLink
                          to="/login"
                          className="btn-all flex items-center"
                        >
                          <IoIosLogIn className="mr-1" /> Login
                        </NavLink>
                        <NavLink
                          to="/register"
                          className="btn-all flex items-center"
                        >
                          <IoIosPersonAdd className="mr-1" /> Register
                        </NavLink>
                      </>
                    )}
                  </div>

                  {/* Mobile button */}
                  <div className="flex md:hidden">
                    <Disclosure.Button className="inline-flex items-center justify-center rounded-md p-2 bg-gray-400 dark:bg-gray-700 focus:outline-none">
                      {open ? (
                        <HiOutlineX
                          className="block h-6 w-6 to-blue-600"
                          aria-hidden="true"
                        />
                      ) : (
                        <HiMenu className="block h-6 w-6" aria-hidden="true" />
                      )}
                    </Disclosure.Button>
                  </div>
                </div>
              </div>

              {/* Menu mobile */}
              <Transition
                show={open}
                enter="transition duration-300 ease-out"
                enterFrom="transform scale-y-0 opacity-0"
                enterTo="transform scale-y-100 opacity-100"
                leave="transition duration-200 ease-in"
                leaveFrom="transform scale-y-100 opacity-100"
                leaveTo="transform scale-y-0 opacity-0"
              >
                <Disclosure.Panel className="md:hidden bg-white text-gray-900 max-md:shadow-2xl dark:text-white dark:bg-gray-800 px-4 py-3 space-y-2 max-md:rounded-xl max-md:w-48 max-md:absolute max-md:right-8 max-md:top-[100px] z-50 ">
                  <NavLink to="/" className="block py-2 hover:text-blue-500">
                    Home
                  </NavLink>
                  {token && (
                    <>
                      <NavLink
                        to="/topic"
                        className="block py-2 hover:text-blue-500"
                      >
                        Topic
                      </NavLink>
                      <NavLink
                        to="/answers"
                        className="block py-2 hover:text-blue-500"
                      >
                        Answers
                      </NavLink>
                    </>
                  )}
                  <Toggle />
                  {token ? (
                    <NavLink
                      to="/logout"
                      className=" py-2 flex items-center hover:text-blue-500"
                    >
                      <CiLogout className="mr-1" /> Logout
                    </NavLink>
                  ) : (
                    <>
                      <NavLink
                        to="/login"
                        className=" py-2 flex items-center hover:text-blue-500"
                      >
                        <IoIosLogIn className="mr-1" /> Login
                      </NavLink>
                      <NavLink
                        to="/register"
                        className=" py-2 flex items-center hover:text-blue-500"
                      >
                        <IoIosPersonAdd className="mr-1 hover:text-blue-500" />{" "}
                        Register
                      </NavLink>
                    </>
                  )}
                </Disclosure.Panel>
              </Transition>
            </>
          )}
        </Disclosure>
        <main className="layout-default__main container flex-1">
          <Outlet />
        </main>
        <footer className="flex-center w-full  flex-col  mt-10 gap-y-6 gap-x-12 border-t border-blue-gray-50 py-6 text-center md:justify-between">
          <ul className="flex flex-wrap items-center gap-y-2 gap-x-8">
            <li className="li-footer">About Us</li>
            <li className="li-footer">License</li>
            <li className="li-footer">Contribute</li>
            <li className="li-footer">Contact Us</li>
          </ul>
          <h1 color="blue-gray" className="font-normal">
            &copy; 2025 ValorD
          </h1>
        </footer>
      </div>
    </>
  );
}

export default LayoutDefault;
