import AdminDashboard from '@/components/dashboard/AdminDashboard';
import { Button } from '@/components/ui/button';
import { logoutUser } from '@/lib/actions/user.actions'
import { validateRequest } from '@/lib/auth';
import { Form } from '@/lib/form'
import { redirect } from 'next/navigation';
import React from 'react'

const Dashboard = async() => {
  // const { user } = await validateRequest();
	// if (!user) {
	// 	return redirect("/login");
	// }
  return (
    <div>
      <AdminDashboard />
    </div>
  )
}

export default Dashboard