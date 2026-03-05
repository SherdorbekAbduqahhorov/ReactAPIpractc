import React, { useEffect, useState, memo } from "react";
import AsosiyNavbar from "./AsosiyNavbar";

function Navbar() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function getUser() {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!res.ok) throw new Error("API da muammo bor");

        const data = await res.json();
        setUsers(data);

      } catch (error) {
        console.log(error);
      }
    }

    getUser();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
       <AsosiyNavbar/>
      <div className="p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {users.map((user) => (
          <div
            key={user.id}
            className="
              bg-gray-400/10
              text-blue-300
              backdrop-blur-lg
              border border-blue-300/20
              rounded-2xl
              p-6
              shadow-xl
              hover:scale-105
              hover:shadow-blue-400/30
              transition
              duration-300
              space-y-2
            "
          >
            <h2 className="text-xl font-bold text-white">
              {user.name}
            </h2>

            <p className="text-sm opacity-80">@{user.username}</p>

            <div className="text-sm space-y-1 mt-3">
              <p>📧 {user.email}</p>
              <p>📞 {user.phone}</p>
              <p>🌐 {user.website}</p>
              <p>📍 {user.address.city}</p>
            </div>

            <div className="mt-4 text-xs opacity-70 border-t border-blue-300/20 pt-2">
              🏢 {user.company.name}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default memo(Navbar);
