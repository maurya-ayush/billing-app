import UserDashboard from '@/components/dashboard/UserDashboard';
import Footer from '@/components/Footer';
import { logoutUser } from '@/lib/actions/user.actions';
import { validateRequest } from '@/lib/auth';
import { Form } from '@/lib/form';
import { redirect } from 'next/navigation';
import React from 'react'


const Dashboard = async () => {
  const { user } = await validateRequest();
	if (!user) {
		return redirect("/login");
	}
  if (user.role === "ADMIN") {
    return redirect("/admin/dashboard");
  }
	return (
		<div>
      <UserDashboard />
    </div>
	);
}

export default UserDashboard