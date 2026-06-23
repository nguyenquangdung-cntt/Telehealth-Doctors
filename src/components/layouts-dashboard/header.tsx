import logo from '../../../public/logo-white.png'

const Header = () => {
  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-400 px-6">
      <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-[#1647C0] flex items-center justify-center">
              <img
                  src={logo}
                  alt="Logo"
                  className="h-8 w-8 rounded-full object-cover"
              />
          </div>
          <p className="text-lg font-bold text-black">
              Telehealth Patient Portal
          </p> 
      </div>

      <div>
        Dr. Admin
      </div>
    </header>
  );
};

export default Header;