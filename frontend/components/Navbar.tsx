"use client";

import { ModeToggle } from './ModeToggle'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

function Navbar() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const t = localStorage.getItem("token");
    setToken(t);
  }, []);

  return (
    <div className="flex justify-between items-center w-full p-5 h-20">

      <div className="flex-1" />

      <div className="flex items-center space-x-4">
        {!token && (
          <Button onClick={() => router.push("/signin")}>
            Login
          </Button>
        )}

        <ModeToggle />
      </div>
    </div>
  )
}

export default Navbar;
