export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <img
              src="https://i.imgur.com/wfY0XQI.png"
              alt="AMMI"
              className="h-12 w-12 rounded-lg"
            />
            <div>
              <h3 className="text-lg font-bold">AMMI Group</h3>
              <p className="text-sm text-slate-400">Corporate HelpDesk System</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all">
              <img
                src="https://www.plihsa.com/wp-content/uploads/2023/02/Plihsa_Logo_Azul.svg"
                alt="PLIHSA"
                className="h-10 brightness-0 invert"
              />
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all">
              <img
                src="https://cdn.prod.website-files.com/644aa64c6bbf20685e1566a4/64664df76170677661f0fc10_millfoods-icon.svg"
                alt="Millfoods"
                className="h-10"
              />
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all">
              <img
                src="https://ptm.mx/images/logo.PTM.svg"
                alt="PTM"
                className="h-10 brightness-0 invert"
              />
            </div>
          </div>

          <div className="text-center border-t border-slate-700 pt-6 w-full">
            <p className="text-sm text-slate-400">
              &copy; {currentYear} AMMI Group. All rights reserved.
            </p>
            <div className="flex items-center justify-center gap-6 mt-3">
              <a
                href="https://www.plihsa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                PLIHSA
              </a>
              <a
                href="https://millfoods.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                Millfoods
              </a>
              <a
                href="https://ptm.mx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                PTM
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
