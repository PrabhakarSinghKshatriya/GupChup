import {Routes, Route} from 'react-router-dom';

import './globals.css';
import { Home,Explore,Saved,AllUsers,EditPost,PostDetails,Profile,UpdateProfile, CreatePost } from './_root/pages/Index';
import SignUpForm from './_auth/forms/SignUpForm';
import SignInForm from './_auth/forms/SignInForm';
import RootLayout from './_root/RootLayout';
import AuthLayout from './_auth/AuthLayout';
import { Toaster } from "@/components/ui/toaster";



const App = () => {
  return (
   <main className="flex min-h-screen ">
    <Routes>
        {/* public routes*/}
        <Route element={<AuthLayout/>} >
      <Route path="/sign-up" element={<SignUpForm/>} />
      <Route path="/sign-in" element={<SignInForm/>} />
        </Route>
      {/* private routes*/}
      <Route element={<RootLayout/>} >
        <Route index element={<Home/>}/>
        <Route path="/explore" element={<Explore/>} />
        <Route path="/saved" element={<Saved/>} />
        <Route path="/all-users" element={<AllUsers/>} />
        <Route path="/create-post" element={<CreatePost/>} />
        <Route path="/update-post/:id" element={<EditPost/>} />
        <Route path="/post?:id" element={<PostDetails/>} />
        <Route path="/profile/:id" element={<Profile/>} />
        <Route path="/update-profile/:id" element={<UpdateProfile/>} />

      </Route>
    </Routes>
    <Toaster /> 
   </main>
  );
};

export default App;