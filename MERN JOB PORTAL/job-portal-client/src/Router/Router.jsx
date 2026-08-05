import {createBrowserRouter} from "react-router-dom";
import App from "../App";
import Home from "../Pages/Home";
import About from "../Pages/About";
import CreateJob from "../Pages/CreateJob";
import MyJobs from "../Pages/MyJobs";
import Login from "../components/Login";



import SalaryPage from "../Pages/SalaryPage";
import UpadateJob from "../Pages/UpadateJob";
import JobDetails from "../Pages/JobDetails";
import Signup from "../components/Signup";
import ResumeForm from "../Pages/ResumeForm";






const router = createBrowserRouter([
    {
      path: "/",
      element: <App/>,
      children:[{path:"/",element:<Home/>},
      {
        path: "/post-job",
        element:<CreateJob/>
      },
      {
        path:"/login",
      element:<Login/>

      },
      {
        path:"/login",
      element:<Signup/>

      },
      {
        path:"/Loginpage",
      element:<Signup/>

      },
    
   
      {
        path:"/my-job",
      element:<MyJobs />

      },

      {
        path:"/salary",
      element:< SalaryPage/>

      },
      {
        path:"edit-job/:id",
      element:< UpadateJob/>,
      loader: ({params}) => fetch(`http://localhost:4000/all-jobs/${params.id}`)
      
      },
      {
        path: "/job/:id",
        element:<JobDetails/>
      },
      {
        path: "/resume",
        element:<ResumeForm/>
      }
      
      
      
      
     
   ],

      
    },
  
  ]);
  export default router;
  