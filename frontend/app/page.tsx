'use client'
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import FacultiesPage from './faculties/page';
export default function Home() {
  const router = useRouter();
  const [role, setRole] = useState<String>("");

  useEffect(() => {
    const storedRole = localStorage.getItem('role');
    if(!storedRole){
      router.push("/signin");
      return;
    }

    setRole(storedRole);
  }, []);

  if (role === null) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {role === 'Admin' ? <>Admin</> : <FacultiesPage/>}
    </div>
  );
}
