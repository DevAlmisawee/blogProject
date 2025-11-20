import { Route,createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router"
import MainLayout from "./Layout/MainLayout"
import UserProfile from "./Component/Profile/UserProfile"
import HomePage from "./Layout/HomePage"
import BlogForm from "./Component/Blog/BlogForm"
import BlogLayout from "./Layout/BlogLayout"
import Login from "./Component/Login/Login"
import UserProfileViewer from "./Component/Profile/UserProfileViewer"
import Register from "./Component/Login/Register"
import Checking from "./Component/Login/Checking"
import { AuthProvider } from "./Component/Hooks/useauthService"
import { Toaster } from "react-hot-toast"
import Blog from "./Component/Blog/Blog"
import  EditBlog  from "./Component/Blog/EditBlog"
import ReadMore from "./Component/Blog/ReadMore"
import NotFound from "./Component/NotFound"
import Setting from "./Component/Setting/Setting"
import ThemeInitializer from "./Component/ThemeInitializer"

function App() {
  
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />}/>
        <Route path="/userprofile/:id" element={<UserProfile />}/>
        <Route path="/addblog" element={<BlogForm />} />
        <Route path="/blogs" element={<BlogLayout />}/>
        <Route path="/login" element={<Login />} />
        <Route path="/userprofileviewer/:userId" element={<UserProfileViewer />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checking" element={<Checking />} />
        <Route path="/blog/:id" element={<Blog />} />
        <Route path="/editpost/:id" element={<EditBlog />} />
        <Route path="/readmore/:id" element={<ReadMore />} />
        <Route path="/settings" element={<Setting />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    )
  )
  return (
    <> 
        
      <AuthProvider>
        <ThemeInitializer >
         <RouterProvider router={router} />
          <Toaster position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              }
            }}
      />
      </ThemeInitializer>
      </AuthProvider>
      
    </>
  )
}

export default App
