export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white mt-4 border-t-4 border-blue-600">
      <div className="max-w-full px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs">
          <div>
            <h4 className="font-bold text-sm mb-3 text-yellow-400">🏛️ Government Links</h4>
            <div className="space-y-1">
              {[
                "President's Office",
                "Prime Minister",
                "Parliament",
                "Supreme Court",
                "Election Commission",
                "RTI Portal",
              ].map((link, index) => (
                <div key={index} className="text-blue-300 hover:text-blue-100 cursor-pointer">
                  • {link}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-3 text-yellow-400">📞 Contact Information</h4>
            <div className="space-y-1 text-gray-300">
              <div>📧 webmaster@upm.gov</div>
              <div>📞 +91-11-2301-XXXX</div>
              <div>📠 +91-11-2301-YYYY</div>
              <div>🏢 Secretariat, Capital City</div>
              <div>📮 PIN: 110001</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-3 text-yellow-400">🔒 Security & Privacy</h4>
            <div className="space-y-1">
              {[
                "Privacy Policy",
                "Terms of Use",
                "Security Guidelines",
                "Cookie Policy",
                "Accessibility",
                "Sitemap",
              ].map((link, index) => (
                <div key={index} className="text-blue-300 hover:text-blue-100 cursor-pointer">
                  • {link}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-3 text-yellow-400">📱 Mobile & Social</h4>
            <div className="space-y-1">
              <div className="text-blue-300">📱 UPM Gov App</div>
              <div className="text-blue-300">🐦 @UPMGov</div>
              <div className="text-blue-300">📘 Facebook/UPMGov</div>
              <div className="text-blue-300">📺 YouTube/UPMGov</div>
              <div className="text-blue-300">📸 Instagram/UPMGov</div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-6 pt-4 text-center">
          <div className="flex flex-wrap justify-center items-center space-x-4 text-xs text-gray-400">
            <span>© 2001 Government of UPM</span>
            <span>|</span>
            <span>Last Updated: {new Date().toLocaleDateString()}</span>
            <span>|</span>
            <span>Version 2.1.0</span>
            <span>|</span>
            <span className="text-green-400">✅ SSL Secured</span>
          </div>
          <div className="mt-2 text-xs text-gray-500">
            Best viewed in Internet Explorer 5.5+ or Netscape 6.0+ at 1024x768 resolution
          </div>
        </div>
      </div>
    </footer>
  )
}
