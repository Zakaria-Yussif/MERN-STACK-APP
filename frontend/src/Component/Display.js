import './Display.css'
import './Admin.css'
import { useState,useEffect,useRef } from "react";
 import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
// import  Carousel  from 'react-responsive-carousel';
// import 'react-responsive-carousel/lib/styles/carousel.min.css';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import QRCode from 'qrcode';

import AOS from 'aos'
import { Icon } from '@iconify/react';
import io  from 'socket.io-client'
import 'aos/dist/aos.css'
// import ChatBot from 'react-simple-chatbot'
import segment, { Checkbox } from 'semantic-ui-react'
// import {BarGraph} from './BarGraph';
// import {AdminAcc} from '../Component/AdminAcc'
// import DatePicker from 'react-datepicker';
import { useSelector,useDispatch } from 'react-redux'

import  fetchData  from './actions'; 
import axios from "axios";
import { Link, json } from 'react-router-dom';
import Login from '../Pages/Login'
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import ReactDOMServer from 'react-dom/server';
import Video from '../Component/vid/vid.mp4.webm'
import {jwtDecode} from 'jwt-decode';
import logo from "../Component/imgs/logoData.png"
import { BarChart, Bar,Pie,PieChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell,ResponsiveContainer } from 'recharts';
import { set, trusted } from 'mongoose';
import { div, imag, sub } from '@tensorflow/tfjs';
import { get } from 'jquery';
import { use } from 'react';
import ChatBot from "react-chatbotify";


//
const socket = io.connect("https://render-backend-28.onrender.com")




 
 



function  Display() {
const [buttonClicked, setButtonClicked] = useState(false);
const [matchOccurred, setMatchOccurred] = useState(false);
// const { copiedArrayData, setCopiedArrayData } = useData();
// const { copiedArrayData } = useData();
const [isListVisible1, setIsListVisible1] = useState("false");
const [Online, setOnline] = useState(false);
const [isListVisible, setIsListVisible] = useState("false");
const [isListVisibleOrder, setIsListVisibleOrder] = useState("false");
const[addEmployee, setAddEmployee]=useState(true)
const [ Employeelist1, setEmployeelist1] = useState([]);
const [ EmployeeListData, setEmployeelistData]=useState([])
const [ allTaskAssigend, setAllTaskAssigned]=useState([])
    const[sendingMsg,setSendingMsg]= useState("");
    const[sendingMsgEvent,setSendingMsgEvent]= useState("");
    const[sendingMsgFollow,setSendingMsgFoll]= useState("");
    const[sendingMsgRecom,setSendingMsgReco]= useState("");
    const[sendingMsgAi,setSendingMsgAi]= useState("");
    const[Id,setId]= useState("");
    const [selectedValue, setSelectedValue] = useState('');
const [message, setMessage]=useState("")

const [display, setDisplay ]=useState(false)
const [messageRev, setReceived]=useState("")
const [messages, setMessages] = useState([]);
const [getAllPictures, setAllPictures] = useState([]); 
const [taskAssigned, setTaskAssigned] = useState([]); 
const [receivedMessages, setReceivedMessages] = useState([])
const [timeData, setTimeData] = useState([])
const [typingUser, setTypingUser] = useState('');
const [name, setName]= useState("");
const [signature,setSignature]=useState("true")
const [increase, setIncrease]= useState(0);
const [increaseData, setIncreaseData]= useState(0);
const [isLoading, setLoading] = useState(false);
const [filterItem, setFilterItem] = useState(false);
const [taskNumber, setTaskNuber] = useState(false);
const [isVisible, setVisible] = useState(false);
const [isVisibleBook, setVisibleBook] = useState(true);
const [isVisiblechat, setVisibleChat] = useState(false);
const [isVisibleTimeSheet, setIsListVisibleTimeSheet] = useState("false");
const [selectedDate, setSelectedDate] = useState(null)
const addEmployeeRef = useRef(null);
const [dataShow,setDataShow]=useState(false)
const[event, setEvent]=useState(false)
const [coursel, setCoursel]=useState(false)
const [userId1, setUserId]= useState("");
const [search, setSearch]= useState("");
const [handleAIData, sethandleAIData]= useState("false")
const [tel, setTel]= useState("");
const [Events, setEvents]=useState("Events")
const [booking, setBooking]= useState([])
const [renderMessage, setRenderMessage]=useState([])
const [picturesArray, setPictures]= useState([])
const[fileData, setFileData]=useState([])
const [dynamicElements, setDynamicElements] = useState([]);
const[decodedEmail, setDecodeEmail]=useState("")
const [overView ,setOverView]=useState("false")
 const [imageUrl, setImageUrl] = useState('');
 const[decodedName, setDecodedName]=useState(" ")
 const[decodedId, setDecodedId]=useState(" ")
 const [emsMarketing, setEmsMarketing] = useState(false)
 const [isAppointment,setIsAppointment]=useState(false)
const [social,setSocial]=useState(false)
const [address, setAddress]= useState("");
const [option, setService]= useState("");
const [isReport, setIsReport]= useState("false")
const [submitTask, setSumbitTask]= useState("false")
// let token = localStorage.getItem("token")
const navigate = useNavigate()
let  storedNum;
const dispatch = useDispatch();
const signaturePadRef = useRef(null);
const sliderRef = useRef(null);
const  data = useSelector((state) => state.data);

////
const [isInputVisible, setInputVisible] = useState("false");
  const [isInputVisible1, setInputVisible1] = useState("false");
  const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [contact, setContact] = useState("");
    const [contract, setContract] = useState("");
    const [position, setPosition] = useState("");
    const[email,setEmail]=useState("")
    const[id,setIdd]=useState("")
    const [ EmployeeList, setEmployeelist]=useState([])
    const [picture, setPic] = useState("");
    const [ delete1, setDelete1] = useState("false");
     const [ delete2, setDelete2] = useState("false");
     const [ deleteEmployee, setDeleteEmployee] = useState("");
       const [checkEmployee, setCheckEmployee]=useState([])
      const [selectedRows, setSelectedRows] = useState([]);
      const [selectedRows1, setSelectedRows1] = useState([]);
      const [tableData, setTableData] = useState([]);
       const [edit1, setEdit] = useState("false");
       const [add, setAdd] = useState("false");
      //  const [ delete1, setDelete1] = useState("false");
      //  const [ delete2, setDelete2] = useState("false");
      //  const [ deleteEmployee, setDeleteEmployee] = useState("");
        //  const [checkEmployee, setCheckEmployee]=useState([])
        const [EditTable, setEditTable]=useState("")
        const [price,setPrice,]=useState("")
        const [numberOfItems, setNumberOfItems]=useState("")
        const [sum, setSum]=useState("")
        const [priceSales,setPriceSales,]=useState("")
        const [numberOfItemsSales, setNumberOfItemsSales]=useState("")
        const [sumSales, setSumSales]=useState("")
        const [salesName, setSalesName]=useState("")
        const[nameSales, setNameSales]=useState("")
        const[salesData,setSalesData]=useState([])
        const[salesDataList,setSalesDataList]=useState([])
        const[newOrderList, setNewOrderList]=useState([])
        const[numberOfBoxes, setNumberOFboxes]=useState("")
        const[liters,setLiters]=useState("")
        const[product,setProduct]=useState("")
        const[retailer,setRetailer]=useState("")
        const[pricePerItem, setPricePerItem]=useState("")
         const[totalBoxes, setTotalBoxes]=useState("")
         const[personName, setPersonName]=useState("")
         const[AmountPaid, setAmountPaid]=useState(0)
         const[paymentList, setPaymentlist]=useState("false")
         const [creditorName, setCreditorName]=useState([]);
         
const [grandTotal, setGrandTotal] = useState(0)
const [dataBarChat, setdataBarChat] = useState([]);
const [dataPieChart, setdataPieChart] = useState([]);
 const [sumTotalUp, setSumTotalUp] = useState([]);
 const [sumTotalUpData, setSumTotalUpData] = useState("");
  const [salesTodayData, setSalesTodayData] = useState([]);
  const [salesTodayDataDisplay, setSalesTodayDataDisplay] = useState([]);
  const [openOrderInput, setOpenOrderInput] = useState(false);
  const [creditorArray, setCreditorArray  ] = useState([]);
  const [SalesCreditortsStatus, setSetSalesCreditortsStatus] = useState([]);
  const [SalesCreditortsStatusDisplay, setSetSalesCreditortsStatusDisplay] = useState([]);
  const[balance, setBalance]=useState("")
  const [salesCreditorsData, setSalesCreditorsData] = useState([]);
  const [saleDataListcreditor, setSaleDataListCreditor]=useState([])
  const [news,setNews]=useState([])
  const [creditorBalance, setCreditorBalance] = useState([]);
  const [totalCost,setTotalCost]=useState('')







        
        

        

  


 let token = localStorage.getItem("token")
// let token ="helo"
if (token){
  console.log("token available")
}else{
  console.log("no token")
}

  function ChatDisplay(){
  setVisibleChat(!isVisiblechat)

  }

  useEffect(() => {
    let storedToken = localStorage.getItem('token');
    if (storedToken) {
       const decoded= jwtDecode(storedToken)
       console.log(decoded)
       if (!decoded){
          alert("Admin Authentification invalid")
         }
         setDecodeEmail(decoded.findEmail)
         setDecodedName(decoded.findName)
         setDecodedId(decoded.userId)
         
          if(decodedId){
            
            socket.emit('setUserId', decodedId);
          }
          
          socket.on('connectedWithId', (userId) => {
            console.log(`Successfully connected with ID: ${userId}`);
            if(userId=== decodedId){
              console.log("online", decodedName)
              setOnline(true)
            
              setUserId((prevData)=>[...prevData, userId])
            }else{
            setOnline(false) }
          });
        
          
          
      }else{
        // alert("Token not exist")
      }
    
    
  }, []);

// [setDecodedId,decodedId,setUserId,setOnline,Online,userId1]
  
  useEffect(() => {
    if (data !== null) {
      console.log("Data has been updated:", data);
      const dataArray = Object.values(data);
      console.log("a", dataArray);
  
      if (Array.isArray(dataArray) && dataArray.length > 0) {
        const match = dataArray.some((item) => item.email === decodedEmail);
  
        if (match) {
          console.log("match");
  setIncrease((prevIncrease) => {
    const newIncrease = prevIncrease + 1;
    localStorage.setItem("TaskNum", String(newIncrease));
    return newIncrease;
  });
        } else {
          console.log("No match");
        }
  
        console.log("increase", increase);
      } else {
        console.log("no data");
      }
  
      // Update local state using setTaskAssigned
      setTaskAssigned(data);
  
      // Use a setTimeout to log the state after the next render
      console.log("Task Assigned after the next render:", taskAssigned);
  
      // Check for a specific condition in taskAssigned
      if (Array.isArray(taskAssigned)) {
        taskAssigned.map((item) => {
          console.log("item", item.name);
        });
      }
    }
  }, [data, taskAssigned, decodedEmail, setIncrease, setTaskAssigned]);
  
  useEffect(() => {
    let storedNum = localStorage.getItem("TaskNum");
    const parsedNum = parseInt(storedNum, 10);
    // setIncreaseData(parsedNum);
    if( parsedNum ===null || isNaN(parsedNum) ){
      setTaskNuber(true)
    }else{
      setTaskNuber(!taskNumber)
      setIncreaseData(parsedNum)
    }

  }, [localStorage, setIncreaseData,increaseData]);
  
  // Add this state variable at the top of your component function
 
  
  
  
  async function GetList() {
  try {
    const response = await axios.get("https://render-backend-28.onrender.com/api/sales/getSales");
    console.log("sales response:", response);

    setButtonClicked(true);

    if (response.status === 200) {
      const data = response.data.sales; // Make sure this matches your backend key

      const newRow = data.map((item) => ({
        checked: <input type="checkbox" />,
        _id:item._id,
        ID: item.ID,
        Product: item.Product,
        Status: item.Status,
        Liters: item.Liters,
        Quantity: item.Quantity,
        Price: item.Price,
        TotalPrice: item.TotalPrice,
        Name: item.Name,
      }));

      

      setSalesData((prevData) => [...prevData, ...newRow]);
      
    } else if (response.status === 201) {
      alert("No Data");
    }
  } catch (error) {
    console.error("Error fetching sales data:", error);
  } finally {
    setButtonClicked(true);
  }
}


  
  async function GetNewOrderList() {
  try {
    const response = await axios.get("https://render-backend-28.onrender.com/api/newOrder/getNewOrder");
    

    setButtonClicked(true);

    if (response.status === 200) {
      const data = response.data.uniqueArray; 
      // Make sure this matches your backend key
      // Make sure this matches your backend key
const newRow = data.map((item) => ({
  _id: item._id,
  checked: <input type="checkbox" />,
  ID: item.ID,
  Product: item.Product,
  Liters: item.Liters,
  NumberOfBoxes: item.NumberOfBoxes,
  numberOfItems: item.numberOfItems,
  PricePerItem: item.PricePerItem,
  TotalPrice: item.TotalPrice,
  Retailer: item.Retailer,
}));






      console.log("Mapped sales data:", newRow);

      setNewOrderList((prevData) => [...prevData, ...newRow]);
      
    } else if (response.status === 201) {
      alert("No Data");
    }
  } catch (error) {
    console.error("Error fetching sales data:", error);
  } finally {
    setButtonClicked(true);
  }
}


useEffect(() => {
  const sum = newOrderList.reduce(
    (s, row) => s + (parseFloat(row.TotalPrice) || 0),
    0
  );
  setGrandTotal(sum);
}, [newOrderList]);



// const steps = [
//    {
//      id: '0',
//      message: 'Welcome to ConnectBusiness,How may I assist you?',
//      trigger: '1',
//    },
//    {
//       id: '1',
//       message: 'Please, type your request below',
//       trigger: '2',
//     },
//    {
//      id: '2',
//      user: true,
//      trigger: 'waiting1',
//    },
   
//     {
//       id: 'waiting1',
//     message: 'hi {decodedName}, {previousValue}, Please select your options',
//    trigger:'3'
//     },
//     {
//       id: '3',
//     options:[
//       {value:"house keeping",label:"house keeping", trigger:'4'},
//       {value:"Car Wash",label:"Car Wash", trigger:'5'},
//       {value:"Personal Care",label:"Personal Care", trigger:'6'},
//     ],
    
//     },
//     {
//       id: '4',
//       component: (
//         <div className='component'  >
//           <span>Thanks for selecting house keeping, kindly schedule an appointemnt for our service' <br></br>You need further assistant connect with customer Agent</span>
//           <button onClick={Chat}>connect</button>
//         </div>
//       ),
//    end:true
//     },
//     {
//       id: '5',
//       component: (
//         <div className='component' >
//           <p>Thanks for selecting Car Wash, kindly schedule an appointemnt for our service'</p>

//           <div>You need further assistant connect with customer Agent</div>
//           <button onClick={Chat}>connect</button>
//         </div>
//       ),
//      end:true,
//     },
//     {
//       id: '6',
//       component: (
//         <div className='component' >
//           <p>Thanks for selecting personal care, kindly schedule an appointemnt for our service'</p>

//           <div>You need further assistant connect with customer Agent</div>
//           <button onClick={Chat}>connect</button>
//         </div>
//       ),
//      end:true
//     },
  
//  ];
 
//  const responsive = {
//   superLargeDesktop: {
//     // the naming can be any, depends on you.
//     breakpoint: { max: 4000, min: 3000 },
//     items: 5,
//     slidesToSlide: 5,
//   },
//   desktop: {
//     breakpoint: { max: 3000, min: 1024 },
//     items: 3,
//     slidesToSlide: 3,
//   },
//   tablet: {
//     breakpoint: { max: 1024, min: 464 },
//     items: 2,
//     slidesToSlide: 2,

//   },
//   mobile: {
//     breakpoint: { max: 464, min: 0 },
//     items: 1,
//     slidesToSlide: 1,
//   }
// };

// const doSpecialThing = () => {
//   // Your custom logic here
//   console.log('Carousel has moved! Do something special.');
// };

const flow = {
    start: {
      message: "Hello! Welcome to our site. What is your name?",
      path: "ask_name"
    },
    ask_name: {
      user: true, // Waits for user text input
      path: "goodbye"
    },
    goodbye: {
      message: (params) => `Nice to meet you, ${params.userInput}! Have a great day!`,
      path: "start" // Loops back to the start
    }
  };
const MyCarousel = () => {
  
}
 function Chat(){
  setVisibleChat(true)

 }

  async function handleChange(event){
    event.preventDefault();

    let bookInfo = {
     address: address,
    tel: tel,
    option: option,
    selectedDate: selectedDate
    };
    
     try {
       let responseBook = await axios.post("http://localhost:8900/booking", bookInfo);
      console.log(responseBook)
      setBooking(responseBook.data.createBooking)
      
          
      const newElement1 = (
        <div className='render'>
        <>
         <p>Thank you for booking appointment for<span>{booking.option}</span>.<br></br>  
         Our works will be at door step on <span>{booking.selectedDate}</span> with <br></br>
         this <span> {booking.address}</span>.We wil contact you 20 mininutes on <span> {booking.tel}</span>
          Thank you</p>
        </>
        </div>
      );
      
         console.log(newElement1)
         alert("Thank for petronising our services.kindly check your notification")
         setVisibleBook(!isVisibleBook)
         const serializedElement = ReactDOMServer.renderToString(newElement1);

    localStorage.setItem("booking", serializedElement);

        

        
      
     } catch (error) {
       console.error("Error booking:", error);
      }
    
  }



   


  useEffect(()=>{
AOS.init({duration:2000})


  },[])

   

  

const handleDateChange = (date) => {
  setSelectedDate(date);
};



function startUp(){
  navigate("/login")
}
const Task = async () => {
  
  try {
    const response = await axios.post("https://render-backend-28.onrender.com/api/task/getAllTaskAsigned", {
      email: decodedEmail,
    });
 console.log(response)
    if (response.status === 200) {
const fileData= response.data.tasks
const copyFileData={...fileData}
  setFileData((prevData)=>[...prevData, copyFileData])
  const finduser= fileData.find((task)=> task.Employee.some((employee)=> employee.email === decodedEmail))
  console.log("find",finduser)


      const newTasks = fileData.Employee.flatMap((task) =>

    
      task.Employee.map((employee, i) => ({
        Title: task.Title,
        ID: task.id,
        Picture:employee.Picture,
        Name: task.Employee.map((employee) => employee.name).join(','),
        Priority: task.Priority,
        File: task.File,
        Message: task.Message, 
        AdminName: task.AdminName,
      }))
    );
    //  handleDownload(response.data.tasks);
      setAllTaskAssigned(newTasks);
      console.log(allTaskAssigend)
    } else if (response.status === 201) {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error("Error fetching tasks:", error);
    // Handle the error as needed, e.g., display an error message to the user
  }
  if(setIsListVisible1){
    setOverView(true)
  }
  setIsListVisible1(true);
  setIsListVisible(!isListVisible);
  setIsListVisibleTimeSheet(true);
  setSumbitTask(true)
  setDataShow(false)
  setOverView(false)
  setIsReport(true)
  setSumbitTask(true)
  setIsListVisibleOrder(true)
  setPaymentlist(true)
 };

 useEffect(()=>{
  setDataShow(true)
 },[setDataShow])

 


 const handleDownload = (event, fileData) => {
  event.preventDefault(); // Prevent the default link behavior
  
  if (Array.isArray(fileData) && fileData.length > 0) {
    console.log("TAAS", fileData);
    fileData.forEach((task) => {
      const taskFileData = task.File;
      console.log( "hel",taskFileData);
      const blob = new Blob([taskFileData]);
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `file_${task.Title}.txt`;
      link.click();
    });
  }
};




useEffect(() => {
  
  
  localStorage.removeItem("TaskNum");
  setIncreaseData(0);
  // setIsListVisible1(true);
  // setIsListVisible(!isListVisible);
}, []); // Empty dependency array to execute only once on mount

const handleEdit=  ()=>{
 
}
const edit=  ()=>{
 
}

useEffect(() => {
  const fetchData = async () => {
    
    try {
    
    } catch (error) {
      console.error('Error:', error);
    }
  };

  fetchData();
}, [decodedEmail, setAllTaskAssigned, allTaskAssigend]);

const fixedPosition = () => {
  if (addEmployeeRef.current && addEmployeeRef.current.scrollTop > 10) {
    setAddEmployee(false);
  } else {
    setAddEmployee(true);
  }
};



useEffect(() => {
  const element = document.querySelector('.addEmployeeTask'); // You can replace this with your actual selector or use addEmployeeRef.current if applicable

  if (element) {
    addEmployeeRef.current = element;
    element.addEventListener('scroll', fixedPosition);

    // Cleanup the event listener on component unmount
    return () => {
      element.removeEventListener('scroll', fixedPosition);
    };
  }
}, []);

// const taskHeaderClass = addEmployee ? 'task_header' : 'task_header change';
// const headerTitle  = addEmployee1 ? 'newTask' : 'newTask change1';
const taskHeaderClass = addEmployee ? 'task_header' : 'task_header change';
 const headerTitle  = addEmployee ? 'newTask' : 'newTask change1';
 const headerTitle1  = addEmployee ? 'newTask2' : 'newTask2 change2';

 const TimeSheet = ()=>{
  if(setIsListVisibleTimeSheet){
    setOverView(true)
  }
  setIsListVisible1(false);
  setIsListVisible(true);
  setIsReport(true)
  setIsListVisible(true)
  setIsListVisible1(true)
  setIsListVisibleTimeSheet(true)
  setOverView(false)
  setPaymentlist(true)
  setIsListVisibleOrder(true)
  
  
  setIsListVisibleTimeSheet(!isVisibleTimeSheet)
  setSumbitTask(true)
  setOverView(false)
 }


  const Start= async () =>{
    
    try {
      const response = await axios.get("https://render-backend-28.onrender.com/api/timSheet");
      console.log("use",response);
      if(response.status===200){
      const NewRow = response.data.uniqueArray.map((item)=>({
        Picture:item.Picture,
        Name:item.LastName,
      }))

      setTimeData((prevData)=>[...prevData, ...NewRow])
      console.log("data",timeData)
      setButtonClicked(true)
      

      }
    } catch (error) {
      
    }
  }
  
  useEffect(() => {
    console.log(search);
    console.log(timeData);
  
    if (Array.isArray(timeData) && timeData.length > 0) {
      const findElement = timeData.find((item) => item.Name === search);
      if (findElement) {
        setFilterItem(true)
        console.log("filter",filterItem)
        
        console.log("Found:", findElement);
      } else {
        console.log("Not found");
        setFilterItem(false)
        console.log("filter1",filterItem)
      }
    } else {
      console.log("No data");
    }
  }, [search, timeData,filterItem, setFilterItem]);
  
function Support(){
  // navigate("/AI_support")
 setDisplay(!display)
}

const appoint = ()=>{
  setCoursel(true)
  setIsAppointment(!isAppointment)
  setEmsMarketing(false)
  setSocial(false)
  setEvents("Book Appointment")
}

const marketing = ()=>{
  setCoursel(true)
  setEmsMarketing(!emsMarketing)
  setSocial(false)
  setIsAppointment(false)
}

const socialMedia = ()=>{
  setCoursel(true)
  setSocial(!social)
  setIsAppointment(false)
  setEmsMarketing(false)
}

const report =()=>{
  setIsReport(!isReport)
  setIsListVisible(true)
  setIsListVisible1(true)
  setIsListVisibleTimeSheet(true)
  setOverView(false)
  setPaymentlist(true)
  setIsListVisibleOrder(true)
  setOverView(false)
  
}

function over (){

if (overView) {
setIsListVisible1(true);
  setIsListVisible(true);
  setIsListVisibleTimeSheet(true);
  setSumbitTask(true)
  setIsListVisibleOrder(true)
  setIsReport(true)
  setPaymentlist(false);
}
  setOverView(!overView)
  

}

function List (){
  
  
  if (!isListVisible1) {
    setOverView(true);

  }
  setIsReport(true)
  setSumbitTask(true)
  setPaymentlist(true)
  setOverView(false)
  setIsListVisible(true)
  setIsListVisibleOrder(true)

    setIsListVisibleTimeSheet(true)
    setSumbitTask(true)
    setIsReport(true)


  setIsListVisible1(!isListVisible1)
}


function submitTaskData (){
  if (!submitTask) {
    setOverView(true);
  }

  setIsListVisible(true)
  setOverView(true)
  setIsListVisible1(true)
  setIsListVisibleTimeSheet(true)
  setIsReport(true)
  setOverView(false)
  setSumbitTask(!submitTask)
  setIsListVisibleOrder(true)
}


function PaymentAmount(){
  if (!paymentList) {
    setOverView(true);
  }


   setIsListVisible(true)
  setIsListVisible1(true)
  setIsListVisibleTimeSheet(true)
  setIsReport(true)
  setSumbitTask(true)
  setPaymentlist(!paymentList)
  setOverView(false)

  
    }
    
const NewOrder= ()=>{

  if(!isListVisibleOrder){
    setOverView(true)
  }
 
  setSumbitTask(submitTask)
  setIsListVisibleOrder(!isListVisibleOrder)
  setOverView(false)
  
   setIsListVisible(true)
  setIsListVisible1(true)
  setIsListVisibleTimeSheet(true)
  setIsReport(true)
  setSumbitTask(true)
  setPaymentlist(true)
  setOverView(false)
}

  // Call the Book function here or place your code here


function Book() {
  setCoursel(!coursel)
  // Create a new div element
  const newElement1 = document.createElement('div');
  newElement1.className = 'render';

  // Create the inner HTML content
  newElement1.innerHTML = `
    <p> On <span>${selectedDate}</span> <span>${sendingMsg}</span> <br>
    with <br>
    the service provider.<br>
    Thank you.</p>
  `;

  // Append the new element to an existing element in the DOM
  const element = document.getElementById('counsel'); // Replace 'counsel' with the actual ID
  if (element) {
    element.appendChild(newElement1);
  } else {
    console.error("Element with ID 'counsel' not found.");
  }

  // Serialize the new element and store it in local storage
  const serializedElement = newElement1.outerHTML;
  localStorage.setItem("booking", serializedElement);

  // Perform any other actions needed
  alert("Thank you for patronizing our services. Kindly check your notifications.");
  
  // Assuming these functions are defined elsewhere in your code
  setEvents("Events");
  setIsAppointment(false);
  
}


 
 
// Example usage:



const clearSignature = () => {
  signaturePadRef.current.clear();
};

const saveSignature = () => {
  const signatureData = signaturePadRef.current.toDataURL();
  // Here you can do something with the signature data like saving it to a database
  console.log('Signature Data:', signatureData);
  setSignature(false)
};
 



function handleAI (){
  sethandleAIData(!handleAIData)
}


const SendMessageData = (e) => {
 console.log("hello")
  e.preventDefault();
  setSendingMsg(e.target.value); 
  console.log(sendingMsg)
  if (sendingMsg.length === 0) {
    console.log("Sorry, message cannot be empty");
  } else {
    const currentTime = new Date();
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const Time = hours + ':' + minutes;

    const DataSend = { 
      
      senderId:decodedId, 
      Message: "You"+":" +" " + sendingMsg, 
      
      Time: Time,
      Name: decodedName
    };
    

    
    setRenderMessage(prevState => [...prevState, DataSend]);
  setSendingMsg("")
  }
};

const handleRadioChange = (event) => {
  setSelectedValue(event.target.value);
};


const submitIncident=  async () =>{

  try {
console.log("hello")

if(sendingMsg.length=== 0 ){
alert("No answer")
}
  setSignature(true)
  const data={
    message:sendingMsg,
    taskId:Id,
    Intro:selectedValue

  }


    
    const response = await axios.post("https://render-backend-28.onrender.com/api/task/submitTask", data)
    console.log("ress", response)
    if (response.status===200){
    alert("Task submitted successfully")
    }
  
  } catch (error) {
    
  }
}
useEffect(() => { 
  const order = 'Order'
  if(lastName==order){ 
    setOpenOrderInput(!openOrderInput)}
  console.log("renderMessage", lastName);
 },[lastName]);


const submitIncidentReport=  async () =>{

  try {
  setSignature(true)
  
  const data={
    messageEvent:sendingMsgEvent,
    messageFollow:sendingMsgFollow,
    messageReco:sendingMsgRecom,
    name:decodedName,

  } 

if(data.length ===0){
alert("fill inputs")
}
    
    const response = await axios.post("https://render-backend-28.onrender.com/api/task/submitReport", data)
    console.log("ress", response)
    if (response.status===200){
    alert("Report submitted successfully")
    }
    
  } catch (error) {
    
  }

}

useEffect(() => {
  try {
    const slider = document.querySelector('.slide-track');
    if (!slider) {
      throw new Error('.slide-track not found');
    }
    
    let scrollAmount = 0;

    const scroll = () => {
      scrollAmount += 1;
      slider.scrollLeft = scrollAmount;

      if (scrollAmount >= slider.scrollWidth - slider.clientWidth) {
        scrollAmount = 0;
      }
    };

    // Interval for scrolling with a delay of 10 milliseconds
    const intervalId = setInterval(scroll, 10);

    // Cleanup function to clear the interval on component unmount
    return () => clearInterval(intervalId);
  } catch (error) {
    console.error('Error in useEffect:', error.message);
  }
}, []);


const AddEmployee2 = (newRow)=>{
  setInputVisible(!isInputVisible)

  
    }

    const[ saveSales, setSaveSales]=useState([])

    const SaveSales = async (min, max) => {
  const today = new Date();
  const datePurchase = `${today.getDate()}/${
    today.getMonth() + 1
  }/${today.getFullYear()}`;

  const newSalesRecord = {
    ID: datePurchase,
    Product: firstName,
    Status: lastName,
    Liters: email,
    Quantity: numberOfItemsSales,
    Price: priceSales,
    TotalPrice: sumSales,
    Name: personName || null,
  };

  // Validate required fields
  const hasEmptyFields = Object.entries(newSalesRecord).some(
    ([key, value]) =>
      key !== "Name" &&
      (value === null || value === undefined || String(value).trim() === "")
  );

  if (hasEmptyFields) {
    alert("Please fill out all inputs");
    return;
  }

  const newRow = {
    checked: false,
    ...newSalesRecord,
  };

  // Combine existing saveSales with the new record immediately
  // so the API receives the up-to-date list
  const updatedSalesList = [...saveSales, newSalesRecord];

  const sendData = updatedSalesList.map((item) => ({
    ID: item.ID,
    Product: item.Product,
    Status: item.Status,
    Liters: item.Liters,
    Quantity: item.Quantity,
    Price: item.Price,
    TotalPrice: item.TotalPrice, // Fixed: was previously item.Price
    Name: item.Name,
  }));

  try {
    // Save to backend
    const response = await axios.post(
      "https://render-backend-28.onrender.com/api/sales/saveSales",
      sendData
    );

    if (response.status === 200 || response.status === 201) {
      console.log("Sales saved successfully", response.data)

      // Update React states only after a successful API call
      
      setSalesDataList((prevData) => [...prevData, newRow]);

      // Reset form inputs
      setSalesData([]);
      setPriceSales("");
      setNumberOfItemsSales("");
      setEmail("");
      setId("");
      setFirstName("");
      setLastName("");
      setNameSales("");
      setSumSales("");
      setInputVisible((prev) => !prev);

      return receipt();
    }
  } catch (error) {
    console.error("Error saving sales:", error);
    alert("Failed to save sales. Please try again.");
  }
};



const Save = async () => {
  
  if (SalesCreditortsStatus.length === 0){
   prompt('Fill all inputs')
  }

  // 1. Format the data array
  const data = SalesCreditortsStatus.map(item => ({
    CreditorID: item._id,
    Name: item.Name,
    Balance: item.Balance,
    Date: item.Date,
    Quantity: item.Quantity,
    Product: item.Product,
    Paid: item.AmountPaid,
    TotalPrice: item.Amount,
  }));

  if(!Object.values(data).some(value=>value =='')){
    const NewRow = SalesCreditortsStatus.map(item => ({
    CreditorID: item._id,
    Name: item.Name,
    Balance: item.Balance,
    Date: item.Date,
    Quantity: item.Quantity,
    Product: item.Product,
    Paid: item.AmountPaid,
    TotalPrice: item.Amount,
  }));
  setSalesCreditorsData((prev)=>[...prev,...NewRow])
    
  }
  

  // 3. API Request and State Management
  try {
    const response = await axios.post('https://render-backend-28.onrender.com/api/creditors/saveCreditors', data);
    
    
    if (response.status === 200) {
      console.log('Data saved successfully');
      // Clear or update your list here safely
      setSalesDataList([]); 
      setSetSalesCreditortsStatus([])
      setInputVisible('true');
      // setSalesCreditorsData([])
    }
  } catch (error) {
    console.error('Error sending data:', error);
  }
};




    
  
    // 1. Update State arrays correctly
    
   
 


    


    const SaveNewOrder = async (min, max) => {
 
    
      min =100;
      max =99;
      
      const newId = ' CTC' + Math.floor(Math.random() * (max - min +1)) + min;
  const today = new Date();
  const day = today.getDate(); // Day of month
  const month = today.getMonth() + 1; // Month is zero-based
  const year = today.getFullYear(); // Full year
  
  const datePurchase = `${day}/${month}/${year}`;
     
  
        // Store the Base64-en#
     
      const newEmployee = {
        ID: datePurchase,
        
        Product: product,
        
      Liters: liters,
      Retailer:totalBoxes,
      numberOfItems:numberOfItems,

        NumberOfBoxes: numberOfBoxes,
        PricePerItem: pricePerItem,
        TotalPrice:sum,
        
      };
    
      // Check if any field is empty
      if (!Object.values(newEmployee).some(value => value === "")) {
        const newRow = {
         
          checked: <input type="checkbox" />,
        
        ID: datePurchase,
        
        Product: product,
        
      Liters: liters,
      Retailer:totalBoxes,
      numberOfItems:numberOfItems,

        NumberOfBoxes: numberOfBoxes,
        PricePerItem: pricePerItem,
        TotalPrice:sum,
        };
    
        // Update state using functional form of setState
        // setEmployeelist(prevData => [...prevData, newRow])
        if(newEmployee){
          console.log(newEmployee)
          let response= await axios.post("https://render-backend-28.onrender.com/api/newOrder/saveNewOrder", newEmployee )
         console.log(response)
           
          }
          setNewOrderList(prevData => [...prevData, newRow]);
          console.log("newOrderLIST",newOrderList)
      
        setInputVisible(!isInputVisible)
        // Update state for individual fields
        setPrice("")
        setNumberOfItems("")
        setEmail("");
        setId("");
        setFirstName("");
        setLastName("");
        // setNameSales("")
        setSum("")
        setContact("")
  
  
     
      } else {
        alert("Fill in all inputs");
      }
    };
  
  function Delete(){

  }
      
const DeleteOrder = async  () => {
  if (selectedRows.length === 0) {
    alert("Please, check the box first");
    return;
  }

  try {
    const response = await axios.post(
      "https://render-backend-28.onrender.com/api/newOrder/deleteNewOrder",
      deleteEmployee
    );

    

    if (response.status === 200) {
      alert("Order(s) deleted successfully.");
      // Optionally, refresh the list or clear selections here
    window.location.reload();

    } else {
      alert("Failed to delete order(s). Please try again.");
    }
  } catch (error) {
    console.error("Error deleting order:", error);
    alert("An error occurred while deleting. Please try again.");
  }
};



const DeleteSales = async () => {
  if (selectedRows.length === 0) {
    alert("Please, check the box first");
    return;
  }

  try {
    const response = await axios.post(
      "https://render-backend-28.onrender.com/api/sales/deleteSales",
      deleteEmployee
    );

    

    if (response.status === 200) {
      alert("Order(s) deleted successfully.");
      // Optionally, refresh the list or clear selections here
    window.location.reload();

    } else {
      alert("Failed to delete order(s). Please try again.");
    }
  } catch (error) {
    console.error("Error deleting order:", error);
    alert("An error occurred while deleting. Please try again.");
  }
};


function EditSales(){
  setEdit(!edit1)
  if(!edit1 && !selectedRows ){
    alert("Check the box first")
  }
 

   setEdit(!edit1)
  }

  
function EditOrder(){
  
  if(!edit1 && !selectedRows){
    alert("Check the box first ")
  }
 
  setEdit(!EditOrder )
 
  }
 
 const handleCheckboxChange = (e) => {
  const checkboxId = e.target.value;
  const checkboxValue = { _id: checkboxId };

  setDeleteEmployee(checkboxValue);

  if (e.target.checked) {
    setSelectedRows((prev) => {
      const exists = prev.some((item) => item._id === checkboxId);
      return exists ? prev : [...prev, checkboxValue];
    });
  } else {
    setSelectedRows((prev) => prev.filter((item) => item._id !== checkboxId));
  }

  console.log("Checkbox selected:", checkboxValue);
};

 

 const handleEditSales = (_id, field, value) => {
  const rowIndex = salesData.findIndex((row) => row._id === _id);
  if (rowIndex === -1) return;

  const updated = [...salesData];
  updated[rowIndex] = { ...updated[rowIndex], [field]: value };

  setTableData(updated);
  setEditTable(updated[rowIndex]);

  console.log("Edited sales row:", updated[rowIndex]);
};


 const handleEditOrder = (_id, field, value) => {
  const rowIndex = newOrderList.findIndex((row) => row._id === _id);
  if (rowIndex === -1) return;

  const updated = [...newOrderList];
  updated[rowIndex] = { ...updated[rowIndex], [field]: value };

  setTableData(updated);
  setEditTable(updated[rowIndex]);

  console.log("Edited order row:", updated[rowIndex]);
};

 
 
    
 
    
    
  
 const SaveEdit = async () => {
  if (!EditTable) {
    alert("Please, check the box and edit data first!");
    return;
  }

  try {
    const response = await axios.post(
      "https://render-backend-28.onrender.com/api/sales/salesUpdates",
      EditTable
    );

    if (response.status === 200) {
      console.log("Edit response:", response);
      alert("Edit saved successfully!");
      setEditTable(null);
      setSelectedRows([]);
    }
  } catch (error) {
    console.error("Error saving sales edit:", error);
    alert("Failed to save edit. Please try again.");
  }
};

const SaveEditOrder = async () => {
  if (!EditTable) {
    alert("Please, check the box and edit data first!");
    return;
  }

  try {
    const response = await axios.post(
      "https://render-backend-28.onrender.com/api/newOrder/newOrderUpdates",
      EditTable
    );

    if (response.status === 200) {
      console.log("Edit response:", response);
      alert("Order edit saved successfully!");
      setEditTable(null);
      setSelectedRows([]);
    }
  } catch (error) {
    console.error("Error saving order edit:", error);
    alert("Failed to save order. Please try again.");
  }
};


useEffect(() => {
  console.log("name",personName)
  if (numberOfBoxes != null && numberOfItems != null) {
    const totalItems = numberOfBoxes * numberOfItems;
    setTotalBoxes(totalItems);

    if (pricePerItem != null && totalItems) {
      const totalPrice = totalItems * pricePerItem;
      setSum(totalPrice);
    }
  }
}, [pricePerItem, numberOfItems, numberOfBoxes])


useEffect(() => {
  if (priceSales != null && numberOfItemsSales != null) {
    let total = priceSales * numberOfItemsSales;
    console.log(total)
    setSumSales(total);
  }
}, [priceSales, numberOfItemsSales])
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await axios.get("https://render-backend-28.onrender.com/api/sales/getSales");
      const rawData = response.data?.sales;

      if (!Array.isArray(rawData)) {
        console.error('Sales data is not an array:', rawData);
        setdataBarChat([]);
        return;
      }

      const formattedData = rawData.map(item => ({
        name: `${item.Product} ${item.Liters}L`,
        orders: Number(item.TotalPrice) || 0,
      }));

      const allowedNames = [
        'Oil 1l',
        'Shower Gel 500ml',
        'Oil 5l',
        'Tomatoes Paste 210g',
        'Tomatoes Paste 410g',
        'Spaghetti 500g',
        'Pasta 500g',
      ];

      const completeData = allowedNames.map(allowed => {
        const matches = formattedData.filter(item =>
          item.name.toLowerCase().includes(allowed.toLowerCase())
        );

        const total = matches.reduce((sum, item) => sum + item.orders, 0);
     


        return {
          name: allowed,
          orders: total
        };
      });

      
       // ✅ now correctly sets the real grand total

      setdataBarChat(completeData);
    } catch (error) {
      console.error('Error fetching sales data:', error);
      setdataBarChat([]);
    }
  };

  fetchData();

}, []);

useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await axios.get("https://render-backend-28.onrender.com/api/sales/getSales");
//       console.log("Sales response:", response);
      if (response.status === 200) {
        const data = response.data.sales;

        // 1. Group records according to the Date Sold (item.ID)
        const salesGroupedByDate = data.reduce((acc, item) => {
          const dateSold = item.ID; // Your dataset uses 'ID' for the date field
          
          if (dateSold) {
            // If this date doesn't exist yet, initialize it
            if (!acc[dateSold]) {
              acc[dateSold] = {
                items: [],
                dayTotalSales: 0,
                dayTotalUnits: 0
              };
            }
            
            // Push the item into its specific date group
            acc[dateSold].items.push(item);
            
            // Accumulate daily metrics
            acc[dateSold].dayTotalSales += Number(item.TotalPrice) || 0;
            acc[dateSold].dayTotalUnits += Number(item.Quantity) || 0;
          }
          return acc;
        }, {});

        // 2. Sort the dates and render them
        const renderedDailyGroups = Object.entries(salesGroupedByDate)
          .sort(([dateA], [dateB]) => {
            // Helper to transform DD/MM/YYYY into an easily sortable YYYYMMDD format
            const cleanDate = (dStr) => {
              const [d, m, y] = dStr.split('/');
              return `${y}${m.padStart(2, '0')}${d.padStart(2, '0')}`;
            };
            return cleanDate(dateB).localeCompare(cleanDate(dateA)); // Latest dates first. Change B and A around to reverse order.
          })
          .map(([date, dayData]) => {
            
            // Group specific product totals within this single day
            const dailyProductTotals = dayData.items.reduce((prodAcc, item) => {
              const pName = item.Product;
              const qty = Number(item.Quantity) || 0;
              if (pName) {
                prodAcc[pName] = (prodAcc[pName] || 0) + qty;
              }
              return prodAcc;
            }, {});

            return (
              <div key={date} style={{ background: 'grey', width: '100%', margin: '20px auto', padding: '10px 4px', height: 'auto', borderRadius: '5px' }}>
                
                {/* Visual Header displaying the current group's Date */}
                <h3 style={{ color: 'white', margin: '0 0 10px 0', textAlign: 'center' }}>📅 Date Sold: {date}</h3>
                
                <table style={{ width: "100%", margin: '0px auto', borderCollapse: "collapse", background: 'white' }}>
                  <thead>
                    <tr style={{ background: '#ddd' }}>
                      <th style={{ padding: '6px', textAlign: 'left' }}>Product</th>
                      <th style={{ padding: '6px', textAlign: 'right' }}>Qty Sold</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(dailyProductTotals).map(([product, quantity]) => (
                      <tr key={product} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: "6px" }}>{product}</td>
,                        <td style={{ padding: "6px", textAlign: 'right' }}>{quantity} units</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <div style={{ width: '25vw', background: 'whiteSmoke', margin: '10px auto 0 auto', padding: '8px', boxSizing: 'border-box' }}>
                  <p style={{ margin: '4px 0' }}>🧾 Total Units Sold: {dayData.dayTotalUnits} units</p>
                  <p style={{ margin: '4px 0', fontWeight: 'bold' }}>Daily Revenue: GH¢ {dayData.dayTotalSales.toFixed(2)}</p>
                </div>
              </div>
            );
          });

        // Save the grouped and sorted JSX components to state
        setSumTotalUp(renderedDailyGroups);
      }
    } catch (error) {
      console.error("Error fetching sales data:", error);
    }
  };

  fetchData();
}, [setSumTotalUp]);




 
const onChangeSelectionPayment = (selectedRows) => {
  console.log(selectedRows, "Selected Rows");
}


    


  
 useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://render-backend-28.onrender.com/api/newOrder/getNewOrder");
        const rawData = response.data?.uniqueArray;
        console.log("rawDataPie",rawData)

        if (!Array.isArray(rawData)) {
          console.error('Sales data is not an array:', rawData);
          setdataPieChart([]);
          return;
        }

        const formattedData = rawData.map(item => ({
          name: `${item.Product} ${item.Liters}`,
          orders: Number(item.TotalPrice) || 0,
        }));

        console.log("form",formattedData)
        const allowedNames = [
           'Oil 1l',
        'Oil 2l',
        'Oil 5l',
        'Tomatoes Paste 210g',
        'Tomatoes Paste 410g',
        'Spaghetti 500g',
        'Pasta 500g',
        ];

        const completeData = allowedNames.map(allowed => {
          const matches = formattedData.filter(item =>
            item.name.toLowerCase().includes(allowed.toLowerCase())
          );
         
          const total = matches.reduce((sum, item) => sum + item.orders, 0)
          console.log("you", total)
          
          
          

          return {
            name: allowed,
            orders: total
          };
        });

        console.log("dataff",completeData)


        setdataPieChart(completeData); // ✅ trigger chart re-render
      } catch (error) {
        console.error('Error fetching sales data:', error);
        setdataPieChart([]);
      }
    };

    fetchData();
  }, []);

const receipt = async () => {
  console.log('sale', salesDataList)
  if (!Array.isArray(salesDataList)) {
    alert("Sales data is invalid.");
    return;
  }

  if (salesDataList.length === 0) {
    alert("No sales data to display.");
    return;
  }


  const userName = prompt("Enter customer name") || "Unknown";
  const userPhone = prompt("Enter phone number") || "N/A";
  const userEmail = prompt("Enter email address") || "N/A";

  const receiptData = {
    company: '<h1>White Olive Ltd</h1>',
    date: new Date().toLocaleDateString(),
    receiptNo: "REC-" + Date.now(),
    items: salesDataList.map(item => ({
      name: item.Product,
      status: item.Status,
      quantity: item.Quantity,
      liters: item.Liters,
      price: item.Price
    }))
  };

  const total = receiptData.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const container = document.getElementById("receipt-area");
  container.innerHTML = "";

  container.style.backgroundImage = `url(${logo})`;
  container.style.backgroundRepeat = "repeat";
  container.style.backgroundPosition = "center";
  container.style.backgroundSize = "20%";
  container.style.opacity = "0.98";
  container.style.zIndex = "0";

  const title = document.createElement("h2");
  title.innerHTML = receiptData.company;
  title.style.margin = "40px 0px";

  const customerInfo = document.createElement("div");
  customerInfo.innerHTML = `
    <p><strong>Name:</strong> ${userName}</p>
    <p><strong>Phone:</strong> ${userPhone}</p>
    <p><strong>Email:</strong> ${userEmail}</p>
    <p><strong>Date:</strong> ${receiptData.date}</p>
    <p><strong>Receipt No:</strong> ${receiptData.receiptNo}</p>
  `;
  customerInfo.style.margin = "2px";

  const table = document.createElement("table");
  table.style.borderCollapse = "collapse";
  table.style.width = "90%";
  table.style.margin = "10px auto";

  const header = document.createElement("tr");
  ["Product", "kg/L/g", "Qty", "Price Per Unit", "Total"].forEach(text => {
    const th = document.createElement("th");
    th.textContent = text;
    th.style.border = "1px solid black";
    th.style.padding = "8px";
    th.style.backgroundColor = "#f0f0f0";
    header.appendChild(th);
  });
  table.appendChild(header);

  receiptData.items.forEach(item => {
    const row = document.createElement("tr");
    [item.name, item.liters, item.quantity, item.price, item.quantity * item.price].forEach(val => {
      const td = document.createElement("td");
      td.textContent = val;
      td.style.border = "1px solid black";
      td.style.padding = "8px";
      row.appendChild(td);
    });
    table.appendChild(row);
  });

  const totalRow = document.createElement("tr");
  totalRow.innerHTML = `
    <td colspan="4" style="text-align:right; border:1px solid black; padding:8px;"><strong>Total</strong></td>
    <td style="border:1px solid black; padding:8px;"><strong>${total.toFixed(2)}</strong></td>
  `;
  table.appendChild(totalRow);

  const subFooter = document.createElement("div");
  subFooter.innerHTML = `
    <p style="text-align:center; font-size:12px; color:gray; margin-top:10px;">
      <span style="color:blue;">Tax (0%): GH¢0.00</span><br/>
      <span style="color:green;">Total Amount Paid: GH¢${total.toFixed(2)}</span><br/>
      <span>Thank you for shopping with us!</span><br/>
      We appreciate your business and hope to see you again soon.
    </p>
  `;
  subFooter.style.zInde="100"

  // 🟨 SALES SUMMARY SECTION
  const salesSummary = document.createElement("div");
  salesSummary.innerHTML = `
    <h3 style="margin-top:30px;">Sales Summary</h3>
    <p><strong>Customer Name:</strong> ${userName}</p>
    <p><strong>Receipt Number:</strong> ${receiptData.receiptNo}</p>
    <p><strong>Phone Number:</strong> ${userPhone}</p>
    <p><strong>Email Address:</strong> ${userEmail}</p>
    <p><strong>Date:</strong> ${receiptData.date}</p>
    <p><strong>Total Items Purchased:</strong> ${receiptData.items.length}</p>
    <ul style="margin-left:20px;">
      ${receiptData.items.map(item => `<li>${item.name} (${item.quantity} × GH¢${item.price})</li>`).join('')}
    </ul>
    <p><strong>Total Amount Paid:</strong> GH¢${total.toFixed(2)}</p>
    <p style="margin-top:10px;">
      Thank you for shopping with <strong>White Olive Ltd</strong>.<br/>
      We appreciate your business and look forward to serving you again!
    </p>
  `;
  salesSummary.style.marginTop = "20px";
  salesSummary.style.fontSize = "14px";
  salesSummary.style.lineHeight = "1.5"
  ;

  // QR Code
  const qrCanvas = document.createElement("canvas");
  const qrData = `Name: ${userName}\nPhone: ${userPhone}\nEmail: ${userEmail}\nReceipt No: ${receiptData.receiptNo}\nTotal: ${total}`;
  await QRCode.toCanvas(qrCanvas, qrData, { width: 120 });
  qrCanvas.style.display = "block";
  qrCanvas.style.margin = "20px auto";

  const footer = document.createElement("div");
  footer.innerHTML = `
    <p style="text-align:center; font-size:12px; color:gray; margin-top:10px;">
      White Olives Oil - Agona-Ashanti<br/>
      Tel: 0556060132/0245019064
    </p>
  `;

  // Append elements to container
  container.appendChild(title);
  container.appendChild(customerInfo);
  container.appendChild(table);
  container.appendChild(subFooter);
  // container.appendChild(salesSummary);
  container.appendChild(qrCanvas);
  container.appendChild(footer);

  // Wait for DOM to render
  await new Promise(resolve => setTimeout(resolve, 100));

  // Convert to canvas
  const canvas = await html2canvas(container, {
    scale: 2,
    useCORS: true
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  const imgProps = pdf.getImageProperties(imgData);
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);


  pdf.save("receipt.pdf");

const smsMessage = `White Olive Ltd
Receipt: ${receiptData.receiptNo}
Name: ${userName}
Items: ${receiptData.items.length}
Total: GH¢${total.toFixed(2)}
Thanks for shopping with us!`;

  const cleanedSalesData = salesDataList.map(item => ({
    ID: item.ID,
    Name: item.Name,
    Product: item.Product,
    Status: item.Status,
    Liters: item.Liters,
    Quantity: item.Quantity,
    Price: item.Price,
    TotalPrice: item.TotalPrice
  }));


const cleanedSalesDataDisplay = salesDataList.map(item => ({
  ID: item.ID,
  Receipt: receiptData.receiptNo,
  Name: item.Name,
  Items: receiptData.items.length,
  Status: item.Status,
  Liters: item.Liters,
  Quantity: item.Quantity,
  Price: item.Price,
  TotalPrice: item.TotalPrice
}));



setSalesTodayData((prev) => {
  const updated = [...prev, ...cleanedSalesData]; // ← FIXED HERE
  localStorage.setItem("totalSales", JSON.stringify(updated));
  return updated;
});



console.log('sales sent', cleanedSalesData )

  try {
    await axios.post("https://render-backend-28.onrender.com/api/sales/saveSales", cleanedSalesData);
    

    const pdfBlob = pdf.output("blob");
    const formData = new FormData();

    formData.append("file", pdfBlob, `${receiptData.receiptNo}.pdf`);
    formData.append("name", userName);
    formData.append("phone", userPhone);
    formData.append("email", userEmail);
    formData.append("total", total);
    formData.append("receiptNo", receiptData.receiptNo);
    formData.append("date", receiptData.date);

await Promise.all([
  axios.post("https://render-backend-28.onrender.com/api/sales/sendReceipt", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  }),
  axios.post("https://render-backend-28.onrender.com/api/sales/sendSms", {
    phone: userPhone,
    message: smsMessage
  })
]);



    alert("Receipt uploaded successfully!");
    setSalesData([]);
    window.location.reload();

  } catch (error) {
    console.error("Error uploading receipt:", error);
    alert("An error occurred while uploading receipt.");
  }
};

useEffect(() => {
  const data = localStorage.getItem("totalSales");
  

  try {
    const dataSale = JSON.parse(data);
    if (Array.isArray(dataSale)) {
      setSalesTodayDataDisplay((prev) => [...prev, ...dataSale]);
    } else {
      console.warn("Expected an array but got:", dataSale);
    }
  } catch (err) {
    console.error("Failed to parse JSON:", err);
  }

}, []);


 const maxOrders = Math.max(...dataBarChat.map(item => item.orders));


  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042","#00ff80","	#1c210f,"];
  const HIGHLIGHT_COLOR = "#FF0000";

  



  
  

const maxValue = Math.max(...dataPieChart.map(item => item.value));

const GetCreditor=async()=>{
  setSalesCreditorsData([])
  
  try{
    const response = await axios.get('https://render-backend-28.onrender.com/api/creditors/getCreditors');
    console.log("find data",totalCost)
const findBalance= response.data.sales.map(item=>item.Balance)

    if(response.status==200){
      const data= response.data.sales
      console.log('rr',data)
      if(!data ||data.length==0){
       return alert('No Payment Made')


      }

  const dataCreditor = data.map(item => ({
    CreditorID: item._id,
    Name: item.Name,
    Balance: item.Balance,
    Date: item.Date,
    Quantity: item.Quantity,
    Product: item.Product,
    Paid: item.Paid,
    TotalPrice:  item.TotalPrice,
    TotalCost: totalCost,
  }));

  

      console.log('data',dataCreditor)
      
      setSalesCreditorsData((prev)=>[...prev, ...dataCreditor])
      console.log('salesCreditorData', salesCreditorsData)
      
    }

  }catch{

  }
}
// 1. Fetch sales data once when the component mounts
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await axios.get("https://render-backend-28.onrender.com/api/sales/getSales");
      const salesData = response.data.sales || [];

      // Map API keys (TotalPrice, ID) to your state structure
      const formattedCreditors = salesData.map((item) => ({
        Name: item.Name,
        Amount: Number(item.TotalPrice || 0), // API uses 'TotalPrice'
        Date: item.ID,                        // API uses 'ID' for date
        Quantity: item.Quantity,
        Product: item.Product,
      }));

      setCreditorName(formattedCreditors);
    } catch (error) {
      console.error("Error fetching sales data:", error);
    }
  };

  fetchData();
}, []); // Empty array ensures this runs only once on mount




// 1. Fetch creditor data ONLY ONCE when the component mounts
 useEffect(() => {
   const getTotalDebt = async () => {
    try {
      const response = await axios.get(
         "https://render-backend-28.onrender.com/api/creditors/getCreditors"     );
     const salesCreditor = response.data.sales;
      setCreditorBalance(salesCreditor);
     console.log("Fetched Creditor Data:", creditorBalance);
     } catch (error) {
      console.error("Error fetching total debt:", error);
    }
  };

  getTotalDebt();
 }, [setCreditorBalance]); // Empty dependency array prevents infinite loops


// 1. Fetch sales ONCE on mount (no duplicates, no infinite loop)
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await axios.get("https://render-backend-28.onrender.com/api/sales/getSales");
      const salesList = response.data.sales || [];
     
      const formattedCreditors = salesList.map((item) => ({
        _id: item._id,
        Name: item.Name,
        Amount: Number(item.TotalPrice || 0), // API uses TotalPrice
        Date: item.ID,                        // API uses ID for the date
        Quantity: item.Quantity,
        Product: item.Product,
      }));

      // Replace state cleanly instead of [...prev, ...findCreditor]
      setCreditorName(formattedCreditors);
    } catch (error) {
      console.error("Error fetching sales data:", error);
    }
  };

  fetchData();
}, []);


// 2. Calculate total debt and remaining balance when inputs change
useEffect(() => {
  const paid = Number(AmountPaid);

  if (!lastName || paid <= 0 || creditorName.length === 0) return;

  console.log("Calculating debt for:", lastName, "with AmountPaid:", paid);

  // Get ALL orders for this customer and sum their Amount
  const customerOrders = creditorName.filter(
    (item) => item.Name?.toLowerCase() === lastName.toLowerCase()
  );

  if (customerOrders.length === 0) return;

  const totalSalesAmount = customerOrders.reduce(
    (sum, item) => sum + Number(item.Amount || 0),
    0
  );

  // Extract product names cleanly instead of joining objects
  const customerTotalProducts = customerOrders
    .map((item) => item.Product)
    .filter(Boolean)
    .join(", ");

  // Get ALL existing balance records for this customer and grab the LAST one
  const matchingBalances = Array.isArray(creditorBalance)
    ? creditorBalance.filter(
        (item) => item.Name?.toLowerCase() === lastName.toLowerCase()
      )
    : [];

  const lastBalanceRecord = matchingBalances[matchingBalances.length - 1];

  // Parse the last Balance safely (handles strings like "1000.00" or "GH$ 1000.00")
  const parsedLastBalance = lastBalanceRecord
    ? Number(String(lastBalanceRecord.Balance).replace(/[^0-9.-]+/g, ""))
    : null;

  // Use the last recorded Balance if one exists; otherwise fall back to totalSalesAmount
  const startingDebt =
    lastBalanceRecord !== undefined && !isNaN(parsedLastBalance)
      ? parsedLastBalance
      : totalSalesAmount;

  console.log(`Starting debt for ${lastName}:`, startingDebt);
 localStorage.setItem('totalSalesAmount',totalSalesAmount)
  // Calculate remaining balance (prevent negative numbers in saved balance)
  const remaining = Math.max(0, startingDebt - paid);
  const updatedAmount = remaining.toFixed(2);
    
  if (remaining <= 0) {
    setBalance("Payment Complete");
  } else {
    setBalance(updatedAmount);
  }

  const latestOrder = customerOrders[customerOrders.length - 1];

  const statusData = {
    Name: lastName,
    Balance: updatedAmount,
    Amount: startingDebt,
    Date: new Date().toLocaleDateString("en-GB"),
    Quantity: latestOrder.Quantity,
    Product: latestOrder.Product ? latestOrder.Product : customerTotalProducts,
    AmountPaid: paid,
    TotalCost:totalSalesAmount,
  };

  setSetSalesCreditortsStatus([statusData]);
  setTotalCost(totalSalesAmount)
  console.log('const', totalCost)
}, [AmountPaid, lastName, creditorName, creditorBalance, setBalance,setTotalCost]);


const onChangeCreditor = (e) => {
  const selectedCreditor = e.target.value;
  setLastName(selectedCreditor);
  setAmountPaid(''); // Reset AmountPaid when a new creditor is selected

  if (!selectedCreditor) {
    setSetSalesCreditortsStatusDisplay([]);
    return;
  }
  
  // 1. Get all orders matching the selected name, excluding broken duplicates (Date: undefined)
  const rawMatches = creditorName.filter(
    (item) =>
      item.Name?.toLowerCase() === selectedCreditor.toLowerCase() &&
      item.Date !== undefined
  );
  const creditorBalanceData= creditorBalance.filter((item) => item.Name?.toLowerCase() === selectedCreditor.toLowerCase()).map((item) => item.Balance);
  // 2. Remove any remaining exact duplicates (by _id or Name + Product + Quantity + Date)
  const matchingOrders = rawMatches.filter(
    (item, index, self) =>
      index ===
      self.findIndex((t) =>
        item._id
          ? t._id === item._id
          : t.Name === item.Name &&
            t.Product === item.Product &&
            t.Quantity === item.Quantity &&
            t.Date === item.Date &&
            t.Balance === item.Balance
      )
  );
  console.log("Matching Orders for", selectedCreditor, ":", matchingOrders);
const lastBalance = matchingOrders.Balance 
  console.log("Clean Matching Orders for", selectedCreditor, ":", lastBalance );

  // 3. Sum the TotalPrice/Amount of unique matching orders
  const totalAmount = matchingOrders.reduce(
    (sum, item) => sum + Number(item.TotalPrice || item.Amount || 0),
    0
  );

  
  console.log(`Total for ${selectedCreditor}:`, totalAmount); // Outputs 556 for "zack"
 
  // 4. Build your display object if at least one match was found
  if (matchingOrders.length > 0) {
    const firstMatch = matchingOrders[0];
 
    const data = {
      Name: firstMatch.Name,
      Amount:creditorBalanceData.length > 0 ? creditorBalanceData[creditorBalanceData.length - 1] : totalAmount,
      Date: new Date().toLocaleDateString("en-GB"),
      Quantity: firstMatch.Quantity,
      Product: firstMatch.Product,
      TotalPrice: totalAmount,
    };

    setSetSalesCreditortsStatusDisplay([data]);
  } else {
    setSetSalesCreditortsStatusDisplay([]);
  }
};







const SaveCreditors = async () => {
  setSalesCreditorsData([])
  if (SalesCreditortsStatus.length === 0){
   prompt('Fill all inputs')
  }

  const removeEmptyEntries = SalesCreditortsStatus.filter(item => item.Name && item.Balance && item.Date && item.Quantity && item.Product && item.AmountPaid && item.Amount);
  // 1. Format the data array
  
  const data = SalesCreditortsStatus.map(item => ({
    CreditorID: item._id,
    Name: item.Name,
    Balance: item.Balance,
    Date: item.Date,
    Quantity: item.Quantity,
    Product: item.Product,
    Paid: item.AmountPaid,
    // TotalPrice:totalCost,
    
  }));

  if(!Object.values(data).some(value=>value =='')){
    const NewRow = SalesCreditortsStatus.map(item => ({
    CreditorID: item._id,
    Name: item.Name,
    Balance: item.Balance,
    Date: item.Date,
    Quantity: item.Quantity,
    Product: item.Product,
    Paid: item.AmountPaid,
    
  }));
  setSalesCreditorsData((prev)=>[...prev,...NewRow])
    
  }
  
console.log('datane',data)
  // 3. API Request and State Management
  try {
    const response = await axios.post('https://render-backend-28.onrender.com/api/creditors/saveCreditors', data);
    
    
    if (response.status == 200) {
      console.log('Data saved successfully');
      
      setInputVisible(true);
      // lastName && setLastName('');
      AmountPaid && setAmountPaid('');
      creditorName && setCreditorName([]);
        
        
    }
  } catch (error) {
    console.error('Error sending data:', error);
  }
};

useEffect(() => {
  const fetchData = async () => {
    try {
      // Corrected to axios.get and added the await keyword
      const response = await axios.get('https://gnews.io/api/v4/top-headlines?category=general&lang=en&country=us&max=10&apikey=60af6d0ebbc18736d75fbbc2a006803a');
      const data= response.data.articles
      // Axios stores the server's response payload directly inside the .data object
      console.log('see',response.data);
      const dataApp=data.map(item=>({
        Content:item.content,
        Image:item.image,
        Title:item.title,
        Name:item.name,
        Description:item.description,


      }))
      setNews(prev=>[prev,...dataApp])
      
    } catch (error) {
      console.error("Error fetching data with Axios:", error);
    }
  };

  fetchData();
}, [setNews]);

const [allCreditors, setAllCreditors]=useState([])

const CreditorsName=async()=>{
  

}






    return ( 
        <> 
        
        
<div id="receipt-area" >
   hdhd
</div>


  




        {token ?  (
          
<div className= "display_token">
<div className='colToken col-token'>

<h5 style={{color:"white"}}>Field Services</h5>
 <ul>
 <li style={{color:"coral"}} >OverView</li>
  <li onClick={List}>Sales</li>
  <li onClick={NewOrder}>New Arrival</li>
    <li onClick={PaymentAmount}>Payment</li> 
  <li onClick={Task}>Task {!taskNumber && (<span className="TaskInc" > <span id="taskNum">{increaseData}</span></span>)}</li> 
  <li onClick={TimeSheet}>Time</li>
  <li onClick={CreditorsName}>Creditors</li>
  <li>Purchase</li>
  
  <li onClick={report}>Report</li> 
  <li ><Link to='/zoom'>WhiteTalk </Link></li>
  <li ><Link to="/AI_support">White AI </Link></li>
  
  

 </ul>
<h5 style={{color:"white"}}>My Documents</h5>
<ul>
<li>Docs</li>
  <li onClick={submitTaskData}>Submit Task</li>
  <li>Sign Docs</li>
  
</ul>
 </div>

 <div className=' colToken col-token1'>

 {overView ? (
  <div className="OverView"  >
  <h4 className={headerTitle} style={{with:"100%" ,textAlign: "center",  zIndex:"20",justifyContent:"center" , margin:" 0px 10px 10px "}}>OverView</h4>
  <div style={{margin:"50px 4px 5px 6px", width:"85%"}}>
  <p id="p" > <span style={{color:"black", fontSize:"18px", fontWeight:"bolder"}}>1.   In response to the evolving landscape of remote work</span>, I embarked on developing a sophisticated remote work application that addresses the challenges faced by distributed teams. This application represents a paradigm shift in how remote teams communicate and manage tasks, offering a comprehensive suite of features to facilitate seamless collaboration.</p>
  <p id="p"><span style={{color:"black", fontSize:"18px", fontWeight:"bolder"}}> 2. At the heart of this application is its ability to foster communication without barriers.</span> Through the integration of chat, audio, and video call functionalities, team members can engage in real-time discussions, brainstorming sessions, and collaborative problem-solving,<Link to="/zoom">connecteZoom here</Link> regardless of their geographical locations. This not only strengthens team cohesion but also enhances productivity by reducing communication delays and misunderstandings.</p>
  <p id="p"><span style={{color:"black", fontSize:"18px", fontWeight:"bolder"}}>3 .To further streamline the task management process,</span> I incorporated a chatbot feature that provides guidance and assistance to users when assigning tasks and sharing files. Leveraging AI technology,<Link to="/AI_support">connectTeam AI </Link> the application intelligently allocates tasks based on workload and expertise, ensuring optimal resource utilization and task prioritization. Additionally, robust Timesheets functionality allows users to accurately record their activities and generate detailed reports, providing valuable insights into productivity trends and areas for improvement.</p>
  <p id="p"><span style={{color:"black", fontSize:"18px", fontWeight:"bolder"}}> 4. Recognizing the importance of effective administrative oversight in remote work environments,</span> I designed an intuitive administrative interface that empowers managers with the tools they need to delegate tasks, manage employee profiles, and track project progress in real time. This not only enhances accountability but also promotes transparency and alignment across the organization.</p>
<p id="p"><span style={{color:"black", fontSize:"18px", fontWeight:"bolder"}}> 5. In conclusion, this remote work application </span> represents a holistic approach to addressing the unique challenges of remote work environments. By providing a robust platform for communication, task management, and administrative oversight, it empowers distributed teams to collaborate effectively, stay organized, and achieve their goals with confidence.</p>
</div>
 
  </div>
  ):(
null
  )}




 {!isListVisible && (
  <div >
  <div className='addEmployeeTask'>
    <h4 className={headerTitle} style={{ textAlign: "center" }}> New Task Assigned</h4>
    
    {allTaskAssigend.map((item, i) => (
        <div key={i}>
        
            
        
            <table className="table-img"  >
          <tr>
          <th >
           <span className="text-primary" >Assigned To:</span> 
            <img src={item.Picture} id='img1' alt={`Task Picture ${i}`} /> 
          </th>
      
            <th className="bg-light p-1 text-success">Task 1</th>
            <th><span style={{fontSize:"14px", }} > <span style={{fontSize:"20px", color:"lightcoral"}}>Names:</span>  {Array.isArray(item.Name)? item.Name.join(","):item.Name}</span></th>
          </tr>
        </table>
        

     
      
        <table  key={i} style={{ width: "97%" }} className="table table-bordered text-secondary tableTask" >
          <thead className="text-light">
            <tr>
              <th id="task0"><input className='input2' type='checkbox' /></th>
              <th id="task0">ID</th>
              <th id="task1">Title</th>
              <th>STATUS </th>
              <th>PRIORITY</th>
              <th id="estimate">ESTIMATE</th>
              <th id='startEnd'>START/END</th>
              <th id='startEnd'>PROGRESS, %</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <th><input className='input2' type='checkbox' /></th>
              <th>{item.ID}</th>
              <td>{item.Title}</td>
              <td>
                <td>
                  <div className='p-2 mb-2 text-primary  status3' id="status1">
                    not Started
                  </div>
                </td>
              </td>
              <td>{item.Proirity}</td>
              <td id="estimate">6hrs</td>
              <td id='startEnd'>{item.DayTime}</td>
              <td id='startEnd'>
                <div className="Container">
                  <div className="progress-bar progress-bar-striped bg-warning shapeProgressNon" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" ></div>
                  <span id="per"></span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>



        <div className="messageTask">
          <p className="p3 border border-primary messageDetails">
            <p style={{fontSize:"15px",fontFamily:"30px"}}>Note:</p><br></br>
            {item.Message}
          </p>
          <div>
  <span>File: {item.File}</span>
  <a href={item.File} onClick={(event) => handleDownload(event, [item])} download={`file_${item.File}.txt`}>Download File</a>
</div>
        </div>

        <div ><hr style={{height:"9px", backgroundColor:"grey", marginTop:"20px", borderRadius:"10px", }}></hr></div>
        </div>
         //
         
      ))}
    </div>
  </div>
)}

    {/* sales */}

 {!isListVisible1 &&(
           <div className='addEmployee1'>

            <h4 id="EmployeeData" style={{ textAlign: "center" }}>Sales</h4>
            <div className='employee-menu'> 
            {/* <input placeholder='Search' type='search' className='employee search'/> */}
            <button  type="button" onClick={receipt}  className=" p-2 mb-2 btn btn-light delete">Receipt</button>
           
            <button  type="button" onClick={AddEmployee2}  className=" p-2 mb-2 btn btn-success delete">Add</button>
            <button  type="button " onClick={SaveSales}  className="btn btn-primary delete">Save</button>
            <button onClick={GetList} disabled={buttonClicked}   style={{ cursor: buttonClicked ? "not-allowed" : "pointer" }} type="button"  className="btn btn-outline-warning delete"> Get List</button>
            <button   type="button" onClick={DeleteSales} class="btn btn-danger delete">Delete</button>
                        <button onClick={EditSales}  type="button" class="btn btn-info delete"> <span  style={{color:" blue", fontSize:"10px",marginRight:"3px"}}><Icon icon="fluent:edit-12-regular" /></span>Edit</button>
                        <button onClick={SaveEdit}  type="button" class="btn btn-secondary delete">Save Edit</button>
            </div>
            
            <table>
  <tr>
  <th>Check</th>
    <th>Date</th>
    <th>Product</th>
    <th>Status</th>
    <th>Liters</th>
    <th>Quantity</th>
    <th>Price 
    <span style={{color:"red"}}>GHS</span></th>
    <th>Total Price <span style={{color:"green"}}>GHS</span></th>
    <th>Name</th>
  </tr>
  
  


  

{salesData.map((row, index) => (
  <tr key={row._id || row.id}>  {/* Prefer _id if using MongoDB */}
      {/* Checkbox */}
      <td>
        <input
          type="checkbox"
          value={row._id}
          data-value1={row._id}
          onChange={handleCheckboxChange}
        />
      </td>
    <td>{row.ID}</td>

    {!edit1 ? (
      <td
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEditSales(row._id, 'Product', e.target.innerText)}
      >
        {row.Product}
      </td>
    ) : (
      <td>{row.Product}</td>
    )}

    {!edit1 ? (
      <td
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEditSales(row._id, 'Status', e.target.innerText)}
      >
        {row.Status}
      </td>
    ) : (
      <td>{row.Status}</td>
    )}

    {!edit1 ? (
      <td
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEditSales(row._id, 'Liters', e.target.innerText)}
      >
        {row.Liters}
      </td>
    ) : (
      <td>{row.Liters}</td>
    )}

    {!edit1 ? (
      <td
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEditSales(row._id, 'Quantity', e.target.innerText)}
      >
        {row.Quantity}
      </td>
    ) : (
      <td>{row.Quantity}</td>
    )}

    {!edit1 ? (
      <td
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEditSales(row._id, 'Price', e.target.innerText)}
      >
        {row.Price}
      </td>
    ) : (
      <td>{row.Price}</td>
    )}

    {!edit1 ? (
      <td
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEditSales(row._id, 'TotalPrice', e.target.innerText)}
      >
        {row.TotalPrice}
      </td>
    ) : (
      <td>{row.TotalPrice}</td>
    )}

{!edit1 ? (
      <td
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEditSales(row._id, ' Name', e.target.innerText)}
      >
        {row.Name}
      </td>
    ) : (
      <td>{row.Name}</td>
    )}
    
  </tr>
))}


 {!isInputVisible && (<tr className='inputTree'>
  <th><input id='input2' type='checkbox' /> </th>
  <td>Date</td>
    <td><input id='input1' type='text' onChange={(e)=>setFirstName(e.target.value)}/></td>
    <td>
    <div className="outline-primary" id="input1">
  <select
    className="form-select"
    style={{ width: "200px", height: "6vh" }}
    value={lastName} // <-- bind to state
    onChange={(e) => setLastName(e.target.value)}
    aria-label="Status selection"
  >
    <option value="">Status</option>
    <option value="Sales">Sales</option>
    <option value="Order">Order</option>
  </select>
</div>

    
    </td>
    <td><input id='input1' type='text' onChange={(e)=>setEmail(e.target.value)}/></td>
    <td><input id='input1' type='text' onChange={(e)=>setNumberOfItemsSales(e.target.value)}/></td>
    <td><input id='input1' type='text' onChange={(e)=>setPriceSales(e.target.value)}/></td>
    <td>{sumSales}</td>
     {!openOrderInput?(null):(
    <td><input id='input1' type='text' onChange={(e)=>setPersonName(e.target.value)}/></td>)}
   
    {/* <td><input id='input1' type='text' onChange={(e)=>setPersonName(e.target.value)}/></td> */}
  </tr>
  )}

  
</table>

           </div>
           )}

           {/* Payment */}

 {!paymentList &&(
           <div className='addEmployee1'>

            <h4 id="EmployeeData" style={{ textAlign: "center" }}>Payment</h4>
            <div className='employee-menu'> 
            {/* <input placeholder='Search' type='search' className='employee search'/> */}
            {/* <button  type="button" onClick={receipt}  className=" p-2 mb-2 btn btn-light delete">Receipt</button> */}
           
            <button  type="button" onClick={AddEmployee2}  className=" p-2 mb-2 btn btn-success delete">Add</button>
            <button  type="button " onClick={SaveCreditors}  className="btn btn-primary delete">Save</button>
            <button onClick={GetCreditor} disabled={buttonClicked}   style={{ cursor: buttonClicked ? "not-allowed" : "pointer" }} type="button"  className="btn btn-outline-warning delete"> Get List</button>
            <button   type="button" onClick={DeleteSales} class="btn btn-danger delete">Delete</button>
                        <button onClick={EditSales}  type="button" class="btn btn-info delete"> <span  style={{color:" blue", fontSize:"10px",marginRight:"3px"}}><Icon icon="fluent:edit-12-regular" /></span>Edit</button>
                        <button onClick={SaveEdit}  type="button" cvass="btn btn-secondary delete">Save Edit</button>
            </div>
            
            <table className='PaymentTable'>
  <tr>
  <th>Check</th>
    <th>Date</th>
    <th>Name</th>
    
    <th>Product</th>
    
    <th>Oust Balance</th>
    <th>Amount Paid
    <span style={{color:"green"}}>GHS</span></th>
    {/* <th>Total Price <span style={{color:"green"}}>GHS</span></th> */}
    <th style={{color:'red'}}>Balance</th>
    <th>Total Cost</th>
  </tr>
  
      

 { salesCreditorsData.map ((row, index) => (
  <tr key={row._id || row.id}>  {/* Prefer _id if using MongoDB */}
    
      <td>
        <input
          type="checkbox"
          value={row._id}
          data-value1={row._id}
          onChange={handleCheckboxChange}
        />
      </td>

    <td>{row.Date}</td>
    
    <td>{row.Name}</td>

    {!edit1 ? (
      <td
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEditSales(row._id, 'Product', e.target.innerText)}
      >
        {row.Product}
      </td>
    ) : (
      <td>{row.Product}</td>
    )}

    


    {!edit1 ? (
      <td
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEditSales(row._id, 'Quantity', e.target.innerText)}
      >
        {row.Balance}
      </td>
    ) : (
      <td>{row.Balance}</td>
    )}

  

    {!edit1 ? (
      <td
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => handleEditSales(row._id, 'TotalPrice', e.target.innerText)}
      >
        {row.Paid}
      </td>
    ) : (
      <td>{row.Paid}</td>
    )}
 <td style={{color:'coral', fontSize:"20px"}}>{row.Balance}</td>
 <td style={{color:'GREEN', fontSize:"20px"}}>{row.TotalPrice}</td>
    
  </tr>
))}


 {!isInputVisible && (<tr className='inputTree'>
  <th><input id='input2' type='checkbox' /> </th>
  {!SalesCreditortsStatusDisplay || SalesCreditortsStatusDisplay.length === 0 ? (
    <td>......</td>
  ) : (
    SalesCreditortsStatusDisplay.map((item, index) => (
      <td key={index}>{item.Date}</td>
    ))
  )}
    <td>
    <div className="outline-primary" id="input1">
  <select
    className="form-select"
    style={{ width: "200px", height: "6vh" }}
    value={lastName} // <-- bind to state

    onChange={(e) => {
    const value = e.target.value;
    setLastName(value);
    onChangeCreditor(e);
  }}
    aria-label="Status selection"
  >
    <option value="">Select Creditor</option>
    {creditorName.map((item, index) => (
      <option key={index} value={item.Name}>{item.Name}</option>
    ))}
  </select>
</div>
   
    </td>
{!SalesCreditortsStatusDisplay || SalesCreditortsStatusDisplay.length === 0 ? (
    <td>......</td>
  ) : (
    SalesCreditortsStatusDisplay.map((item, index) => (
      <td key={index}>{item.Product}</td>
    ))
  )}
  {!SalesCreditortsStatusDisplay || SalesCreditortsStatusDisplay.length === 0 ? (
    <td>......</td>
  ) : (
    SalesCreditortsStatusDisplay.map((item, index) => (
      <td style={{color:'green', fontSize:"20px"}} key={index}> <span style={{color:'black' ,marginRight:"3px"}}>GH$</span>{item.Amount}</td>
    ))
  )}
    {/* <td><input id='input1' type='text' onChange={(e)=>setEmail(e.target.value)}/></td>
    <td><input id='input1' type='text' onChange={(e)=>setNumberOfItemsSales(e.target.value)}/></td> */}
     {/* <td><input id='input1' type='text' onChange={(e)=>setPriceSales(e.target.value)}/></td>  */}
    
    <td><input id='input1' type='text' onChange={(e)=>setAmountPaid(e.target.value)}/></td>
  <td style={{color:'coral', fontSize:"20px", border:"1px solid #ccc"}}> <span style={{color:'black' ,marginRight:"3px"}}>GH$</span>{balance}</td>
   {!SalesCreditortsStatusDisplay || SalesCreditortsStatusDisplay.length === 0 ? (
    <td>......</td>
  ) : (
    SalesCreditortsStatusDisplay.map((item, index) => (
      <td style={{color:'blue', fontSize:"20px"}} key={index}> <span style={{color:'black' ,marginRight:"3px"}}>GH$</span>{item.TotalPrice}</td>
    ))
  )}
  </tr>
  )}

  
</table>



           </div>
           )}

           {/* New Order Table */}


           {!isListVisibleOrder &&(
           <div className='addEmployee1'>

            <h4 id="EmployeeData" style={{ textAlign: "center" }}>Arrival Orders</h4>
            <div className='employee-menu'> 
            <input placeholder='Search' type='search' className='employee search'/>
           
            <button  type="button" onClick={AddEmployee2}  className=" p-2 mb-2 btn btn-success delete">Add</button>
            <button  type="button " onClick={SaveNewOrder}  className="btn btn-primary delete">Save</button>
            <button onClick={GetNewOrderList} disabled={buttonClicked}   style={{ cursor: buttonClicked ? "not-allowed" : "pointer" }} type="button"  className="btn btn-outline-warning delete"> Get List</button>
            <button   type="button" onClick={DeleteOrder} class="btn btn-danger delete">Delete</button>
                        <button onClick={EditOrder}  type="button" class="btn btn-info delete"> <span  style={{color:" blue", fontSize:"10px",marginRight:"3px"}}><Icon icon="fluent:edit-12-regular" /></span>Edit</button>
                        <button onClick={SaveEditOrder}  type="button" class="btn btn-secondary delete">Save Edit</button>
            </div>
            
            <table>
  <tr>
  <th>Check</th>
    <th>Date</th>
    <th>Product Name</th>
    <th>Sizes/Litres/G/KG</th>
    <th>Number Of Boxes</th>
    <th>Items Per Box</th>
    <th>Total Items</th>
    
    <th> Price Per Item <span style={{color:"green"}}>GHS</span></th>
    <th><span style={{color:"blue"}}> Total Cost GHS</span></th>
  </tr>
  
  <tr>
  <th><input id='input2' type='checkbox'/></th>
  <th> Thurs/4/2025 </th>
    <td>oil</td>
    <td>1 liters</td>
    <td>5</td>
    <td>20</td>
    <td>100</td>
    <td>1000</td>
    <td>2000</td>
    {/* <td>2000</td> */}
  </tr>


 

{newOrderList.map((row) => (
    <tr key={row._id || row.id}>  {/* Prefer _id if using MongoDB */}
      {/* Checkbox */}
      <td>
        <input
          type="checkbox"
          value={row._id}
          data-value1={row._id}
          onChange={handleCheckboxChange}
        />
      </td>

      {/* Purchase Date */}
      <td>{row.ID}</td>

      {/* Product */}
      <td
        contentEditable={!edit1}
        onBlur={(e) => handleEditSales(row._id, 'Product', e.target.innerText)}
      >
        {row.Product}
      </td>

      {/* Liters */}
      <td
        contentEditable={!edit1}
        onBlur={(e) =>  handleEditOrder(row._id, 'Liters', e.target.innerText)}
      >
        {row.Liters}
      </td>

      {/* Number of Boxes */}
      <td
        contentEditable={!edit1}
        onBlur={(e) =>  handleEditOrder(row._id, 'NumberOfBoxes', e.target.innerText)}
      >
        {row.NumberOfBoxes}
      </td>

      {/* Number of Items */}
      <td
        contentEditable={!edit1}
        onBlur={(e) =>  handleEditOrder(row._id, 'numberOfItems', e.target.innerText)}
      >
        {row.numberOfItems}
      </td>

      {/* Price Per Item */}
      <td
        contentEditable={!edit1}
        onBlur={(e) =>  handleEditOrder(row._id, 'PricePerItem', e.target.innerText)}
      >
        {row.PricePerItem}
      </td>

      {/* Retailer */}
      <td
        contentEditable={!edit1}
        onBlur={(e) =>  handleEditOrder(row._id, 'Retailer', e.target.innerText)}
      >
        {row.Retailer}
      </td>

      {/* Total Price */}
      <td
        // contentEditable={!edit1}
        // onBlur={(e) =>  handleEditOrder(row._id, 'TotalPrice', e.target.innerText)}
      >
        {row.TotalPrice}
      </td>
    </tr>
  ))}


 
 {!isInputVisible && (<tr className='inputTree'>
  <th><input id='input2' type='checkbox' /> </th>
  <td></td>
    <td><input id='input1' type='text' onChange={(e)=>setProduct(e.target.value)}/></td>
    <td><input id='input1' type='text' onChange={(e)=>setLiters(e.target.value)}/></td>
    <td><input id='input1' type='number' onChange={(e)=>setNumberOFboxes(e.target.value)}/></td>
    <td><input id='input1' type='number' onChange={(e)=>setNumberOfItems(e.target.value)}/></td>
    <td onChange={(e)=>setRetailer(e.target.value)}>{totalBoxes}</td>
    <td><input id='input1' type='text' onChange={(e)=>setPricePerItem(e.target.value)}/></td>
    <td style={{color:"blue"}} onChange={(e)=>setPrice(e.target.value)} >{sum}</td>
  
    {/* <td><input id='input1' type='text' onChange={(e)=>setPosition(e.target.value)}/></td>  */}
  </tr>
  )}

  
</table>

<div style={{left:"100px" , marginTop:"50PX"}}  >
  <table>
  <tr>
    <th style={{width:"500px", fontSize:"20px", fontFamily:"bold"}}><button class="btn btn-outline-success" >Total Cost oF Goods Ordered</button></th>
    <th></th>
    <th></th>
    <th></th>
    <th></th>
    <th></th>
    <th></th>
    <th></th>
    </tr>
    <tr>
      <td id='totalCOST'></td>
      <td id='totalCOST'></td>
      <td id='totalCOST'></td>
      <td id='totalCOST'></td>
      <td id='totalCOST'></td>
      <td id='totalCOST'></td>
      <td id='totalCOST'></td>
      <td id='totalCOST'></td>
       <td id='totalCOST'></td> 
      <td id='totalCOST'  style={{width:"50px", fontSize:"20px", fontFamily:"bold" ,color:"BLUE", m:"50px"}}>
  Grand Total: {grandTotal.toFixed(2)}

</td>
    </tr>
  </table>
</div>

           </div>
           )}


           
          
         { !isVisibleTimeSheet &&
         (  <div  className='addEmployeeTask'> 
            <h4 className={headerTitle1} style={{ textAlign: "center" }}> Employee TimeSheet</h4>

            <table className="table-img"  >
          <tr>
          <th  style={{fontSize:"12px"}}>
           <span className="text" ><img src="https://www.qbuildsoftware.com/wp-content/uploads/TimeSheet-Logo-VRT-300x200-alpha-300x200.png"  style={{heigh:"40px",width:"50px"}}/>TimeSheet:</span> 
           <span className="text" >To Validate</span> 
           <span className="text" >Report:</span> 
           

          </th>
      
            <th className="bg-light p-1 text-success"> 
            <span></span></th>
            <th style={{fontSize:"15px"}}>
            
            <span className="text" ><Icon icon="tabler:message-circle-2-filled" /></span> 
            <span className="text" ><Icon icon="flat-color-icons:settings" /></span> </th>
          </tr>
          <div></div>
            
            
        </table>
        <hr></hr>

        <div style={{fontSize:"14px",  marginTop:"-25px", display:"flex",flexDirection:"row" ,backgroundColor:"white", width:"100%", height:"10vh"}}>
          
           <table   >
          <tr>
          <th  style={{fontSize:"14px"}}>
          <span> <Icon style={{height:"30px ", color:"lightcoral"}} icon="mingcute:settings-2-line" />MyTimeSheet</span> 
            <span></span>
            
          </th>
      <th><div>
              <span ><Icon style={{width:"30px"}} icon="mdi:arrow-left-bold" /></span>
              <span  style={{width:"300px"}}>Week<span style={{border:"2px solid lightblue", width:"auto"}}>1</span></span>
              <span><Icon style={{width:"30px"}} icon="mdi:arrow-right-bold" /> </span>
            </div></th>

            <th > 
            <span >
          <input className='  border' placeholder='Search...'   onChange={(e)=>setSearch(e.target.value)} type='search' style={{ height:"4vh",outlineStyle:"none",borderRadius:"10PX" ,textAlign:"center" ,padding:" 2px" }}/></span>
          </th>
          <th>
          <span className=" outline border border-danger " disabled={buttonClicked}   style={{ cursor: buttonClicked ? "not-allowed" : "pointer" }} style={{width:"150px",height:"50px",fontSize:"12px"}} onClick={Start}>  START</span> 
           </th>
          </tr>
       
            
      
        </table>
  
        <hr></hr>
          </div>

          <table className=' table  sm table-striped'>

          

          <thead className="thead-light">
            <tr>
            <th>  <span style={{width:"500px",padding:"4px", fontSize:"14px", height:"100px" ,backgroundColor:"lightgrey"}} >No.</span></th>
            <th><span>Names</span></th>
            <th  className="wide "  ><span style={{width:"500px",padding:"2px", fontSize:"14px", height:"100px" ,backgroundColor:"lightblue"}}>Activities</span>
          </th>
           <th>
            
           </th>
           <th>
          <span>Pic</span>
           </th>
       <th><span>Mon</span></th>
       <th><span>Tue</span></th>
       <th><span>Wed</span></th>
       <th><span>Thur</span></th>
       <th><span>Fr</span></th>
       <th><span>Sat</span></th>
       <th><span>Sun</span></th>
       <th className='wide2'> <span>Hours</span></th>
       
       
            </tr>
          </thead>
        <tbody>
          <tr>
          <td><span>1</span></td>
           <td><span>Zakaria</span></td>
 <td className="wide"  > <span  style={{width:"100px",borderStyle:"1px solid blue"}}>f</span><span>Service meetings</span></td>
 <td></td> 
 <td><img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D" style={{ width:"40px",height:"40px", borderRadius:"50%"}}/></td>
<td><span>0:00</span></td>
<td><span>20:00</span></td>
<td><span>0:40</span></td>
<td><span>05:00</span></td>
<td><span>0:00</span></td>
<td><span>0:00</span></td>
<td><span>57:00</span></td>

<th className='wide2'> <span>40:00</span></th>

          </tr>

          <tr>
          <th><span>2</span></th>
          <th><span>John</span></th>
 <td className="wide"  > <span  style={{width:"100px",borderStyle:"1px solid blue"}}>f</span><span>Financial Report meeting</span></td>
 <td></td> 
 <td><img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D" style={{ width:"40px",height:"40px", borderRadius:"50%"}}/></td>
<td><span>10:00</span></td>
<td><span>0:00</span></td>
<td><span>03:40</span></td>
<td><span>05:00</span></td>
<td><span>1:00</span></td>
<td><span>0:00</span></td>
<td><span>7:00</span></td>

<th className='wide2'> <span>20:00</span></th>

          </tr>

      {timeData.map((elem,p)=>(

        <tr
    key={p}
    className={filterItem && elem.Name === search  ? 'selected-row' : ''}
    style={{ backgroundColor: filterItem ? "blue" : "none" }}
  >
          <td><span>1</span></td>
           <td><span>{elem.Name}</span></td>
 <td className="wide"  > <span  style={{width:"100px",borderStyle:"1px solid blue"}}>f</span><span>Service meetings</span></td>
 <td></td> 
 <td><img src={elem.Picture} style={{ width:"40px",height:"40px", borderRadius:"50%"}}/></td>
<td><span>0:00</span></td>
<td><span>20:00</span></td>
<td><span>0:40</span></td>
<td><span>05:00</span></td>
<td><span>0:00</span></td>
<td><span>0:00</span></td>
<td><span>57:00</span></td>

<th className='wide2'> <span>40:00</span></th>

          </tr>
        ))}
        </tbody>
        </table>
            </div>

          )}



          
{!isReport && (
  <div  className='addEmployeeTask' style={{height:"20vh"}}> 
            <h4 className={headerTitle1} id="report" style={{ textAlign: "center", justifyContent:"center" , margin:" 0px 0px"}}> Employee  Report</h4>

            <table className="table"  style={{margin:"30px 0px", fontSize:"20px"}} >
          <tr>
          <th >
           <span className="text-success"  >Name:
             <span style={{borderBottom:"2px solid green"}}>James</span>


             </span> 
          </th>
      
            
            <th><span className="text-success" style={{fontSize:"14px", color:"green" }} > Date of Report: <span  style={{fontSize:"17px",borderBottom:"2px solid green"}}>24/06/2024</span></span></th>
            
          </tr>
          <tr>
            
          </tr>
        </table>

        <table className="table"  style={{margin:"-20px 0px", fontSize:"20px"}} >
          <tr>
          <th >
           <span className="text-success"  >Title/Position:
             <span style={{borderBottom:"2px solid green"}}>General Manager</span>
             </span> 
          </th>
      
            
            <th><span className="text-success" style={{fontSize:"17px", }} > Report Incident Number:<span  style={{fontSize:"17px", borderBottom:"2px solid green"}}>IN063737</span> </span></th>
            
          </tr>
          <tr>
            
          </tr>
        </table>
<div className="incident">
<span className=' bg-success text-white gg ' style={{width:"100%", height:"4vh", color:"white", position:"sticky"}}>
  <span style={{color:"white", fontSize:"18PX", }}>EMPLOYEE INCIDENT INFORMATION</span></span>
  <div className='incident_info'>
    <div style={{width:"70%", height:"4vh", color:"green", margin:"20px 2px 20px"}}>
    <span >Employee Explanation of Event </span><br></br>
    <span><textarea 
    rows="4"
    onChange={(e) => setSendingMsgEvent(e.target.value)} 
    id="incident_input"
        cols="40"
    style={{width:"70%", height:"10vh", outline:"none", borderRadius:"10PX"}} /></span>
  
    </div>
    <div style={{width:"70%", height:"4vh", color:"green", margin:"70px 40px 40px"}}>
    <span >Result of Action Executed, Planned oR Recommended </span><br></br>
    <span><textarea 
    rows="4"
    id="incident_input"
    onChange={(e) => setSendingMsgReco(e.target.value)} 
        cols="40"
    style={{width:"70%", height:"10vh", outline:"none", borderRadius:"10PX"}} /></span>
  
    </div>
    
    <div style={{width:"70%", height:"4vh", color:"green", margin:"50px 50px 20px"}}>
    <span >Any Events Leading to Immediately Following  </span><br></br>
    <span><textarea 
    rows="4"
    onChange={(e) => setSendingMsgFoll(e.target.value)} 
    id="incident_input"
        cols="40"
    style={{width:"70%", height:"10vh", outline:"none", borderRadius:"10PX"}} /></span>
  
    </div>
  </div>
</div>

<div className="incident_footer">
{/* 
 <div >Signature:<SignaturePad style={{borderBottom:"2px solid green", width:"300px"}} ref={signaturePadRef} />
 {signature ? (<span style={{height:"2vh",  margin:"-100px -100px", position:"absolute"}} > <button style={{margin:" 0px 30px"}} onClick={clearSignature}>Clear</button>
      <button onClick={saveSignature}>Save</button></span>):(null)}
      
      
   </div> */}
<div><input type="checkbox"/> Immediate Following </div>
<div style={{width:"100px", height:"6vh", margin:"0px 100px"}} onClick={submitIncidentReport} className='btn btn-outline-danger'>Submit</div>
 </div>


</div>

)}




{!submitTask && (
  <div  className='addEmployeeTask' id="sumbitSS" style={{height:"20vh" }}> 
            <h4 className={headerTitle1} id="report2" style={{ textAlign: "center", justifyContent:"center" , margin:" 0px 0px"}}>Submit Task</h4>

            <table className="yu"  style={{margin:"40px 10px"}} >
          <tr>
          <th  style={{fontSize:"12px"}}>
           <span className="text" ><img src="https://www.qbuildsoftware.com/wp-content/uploads/TimeSheet-Logo-VRT-300x200-alpha-300x200.png"  style={{heigh:"40px",width:"50px"}}/>TimeSheet:</span> 
           <span className="text" >To Validate</span> 
           <span className="text" >Report:</span> 
           

          </th>
      
            <th className="bg-light p-1 text-success"> 
            <span></span></th>
            <th style={{fontSize:"15px"}}>
            
            <span className="text" ><Icon icon="tabler:message-circle-2-filled" /></span> 
            <span className="text" ><Icon icon="flat-color-icons:settings" /></span> </th>
          </tr>
          <div></div>
            
            
        </table>
        
        <table className="yu"  style={{margin:"-40px 10px"}} >
          <tr>
          <th  style={{fontSize:"12px"}}>
           {/* <span className="text" ><img src="https://www.qbuildsoftware.com/wp-content/uploads/TimeSheet-Logo-VRT-300x200-alpha-300x200.png"  style={{heigh:"40px",width:"50px"}}/>TimeSheet:</span> 
           <span className="text" ></span> 
           <span className="text" >Report:</span>  */}
           

          </th>
      
            <th className="bg-light p-1 text-success"> 
            <span></span></th>
            <th style={{fontSize:"15px"}}>
{/*             
            <span className="text" ><Icon icon="tabler:message-circle-2-filled" /></span> 
            <span className="text" ><Icon icon="flat-color-icons:settings" /></span> </th> */}
            </th>
          </tr>
          <div></div>
            
            
        </table>

        <div style={{display:"grid",  height:"7vh",gridTemplateColumns:"40% 30% 20%", margin:" 60px 0px", background:"white", borderRadius:"10px"}}>
        <div className="outline-primary">  <input placeholder='Title' style={{ width:"200px", margin:"4px 8px", display:"flex", height:"5vh"}} className="form-control" aria-label="With textarea" /></div>
        <div className="outline-primary">
        <select className="form-select"  style={{ width:"200px", height:"6vh"}} aria-label="Default select example">
  <option selected>Status</option>
  <option value="1">Priority</option>
  <option value="2">Normal</option>
  <option value="3">OverDue</option>
</select>
        </div>
        <div   style={{ width:"200px", margin:"3px 0px", height:"6vh"}} >
        
      <span  onClick={handleAI} className="btn btn-outline-danger" style={{ width:"200px", margin:"0px 0px", height:"6vh"}} >  AI Support</span>


    {!handleAIData && (
      <div  id='AI' style={{margin:"20px  -90px", width:"420px", height:"77vh", borderRadius:"10px" , boxShadow:" 10px 10px 10px 6px rgba(44,31,31,.4)"}}>
      
      <div id="AI_image" style={{ width:"410px", height:"65vh" , margin:"10px 0px", overflowX:"hidden", overflowY:"scroll",}}> 
     <div  style={{ width:"400px", height:"60vh", zIndex:"0", position:"relative" }}> 
     
     <img  style={{width:"380px", height:"60vh", }} src="https://cdn-images-1.medium.com/max/1600/1*PKlBOfhHY3AXbsa0kUf9tA.png"/>
    
     <span style={{margin:"14px 10px" ,position:"absolute", width:"300px", height:"63vh", color:"grey" }}>
     {renderMessage.map((item,k)=>(
        <div key="k"  style={{width:"370px",margin:"10px 10px",padding:"4px 4px 4px 3px",borderRadius:"0% 10px 0% 10px", height:"auto",overflowWrap:"break-word"  }}>
         <p style={{textAlign:"start",color:"lightgrey"}}>{item.Message}</p>
         <span style={{textAlign:"end", right:"30px",margin:"-143px 105px",color:"lightcoral"}}>{item.Time}</span>
          {/* <span style={{left:"30px",color:"lightcoral"}}>{item.Name}</span>  */}
        </div>
      ))}
      </span> 
      
      
     </div>
      
      </div>
      
      <div style={{display:"grid",gridTemplateColumns:"60% 30%" ,width:"90%", height:"auto"}}>
        <textarea className="form-control"   onChange={(e) => setSendingMsgAi(e.target.value)} rows="4" cols="40" style={{width:"300px", margin :"0px 5px", height:"7vh", minHeight:"7vh",}} />
        
<button onClick={SendMessageData } Id="AI_Icon"  style={{margin:"0px 100px 0px ",width:"70px", borderRadius:"0px 10px 10% 10% 0px"}} > <Icon  style={{fontSize:"25px"}}  icon="zondicons:send" /></button>
        <span></span>
      </div>
      </div>)}
        
        
        
        </div>
        </div>
  <div className="submitRT" style={{margin:"-40px 0px"}}>
    <div style={{width:"50%", fontSize:"17x", margin:"10px", backgroundColor:"white", borderRadius:"10PX", height:"6vh", display:"grid", gridTemplateColumns:" 10% 10% 10% 10% 10% 13% 13% 13% 13%"}}>
    <span><Icon style={{fontSize:"20px",fontWeight:"bolder" ,color:"black"}} icon="fluent:text-bold-16-filled" /></span>
<span style={{fontSize:"20px"}}><Icon icon="ph:text-a-underline-bold" /></span>
   
    <span><Icon style={{fontSize:"20px"}}icon="ph:text-italic-bold" /></span>
    <span><Icon  style={{fontSize:"20px"}}icon="ph:text-h-bold" /></span>
    <span><Icon style={{fontSize:"20px"}} icon="ph:text-align-left-bold" /></span>
    <span><Icon  style={{fontSize:"20px"}} icon="ph:text-columns-bold" /></span>
    <span><Icon style={{fontSize:"20px"}}icon="el:fontsize" /></span>
    <span><Icon style={{fontSize:"20px"}}icon="fluent:color-line-16-filled" /></span>
    <span><Icon style={{fontSize:"20px"}}icon="majesticons:share" /></span>

    </div>
    <div style={{width:"80%", margin:"0px -100px", height:"60vh"}}>
      <span style={{width:"80%",height:"4vh", margin:"10px", borderRadius:"10px"}}> 
      </span>
      <span><textarea 
      placeholder="Type here ..."
      class="form-control" aria-label="With textarea"
       onChange={(e) => setSendingMsg(e.target.value)}
    rows="4"
    id="incident_input2"
        cols="40"
    style={{width:"70%", height:"50vh", padding:"3px", outline:"none", borderRadius:"10PX" , margin:"0px 110px"}} /></span>
  <div> 
   



   
  
  </div>
    </div>
    

     
    
  </div>
  
  <div style={{margin:"40px  10px", width:"600px", display:"flex",  flexDirection:"row",height:"10vh",background:"white", borderRadius:"10px" }}>
  
  <div className="outline-primary">  <input  onChange={(e) => setId(e.target.value)} placeholder='Task ID' style={{ width:"200px", margin:"4px 8px", display:"flex", height:"5vh"}} className="form-control" aria-label="With textarea" /></div>
  <div className="outline-primary">  <input placeholder='Group Names' style={{ width:"200px", margin:"4px 8px", display:"flex", height:"5vh"}} className="form-control" aria-label="With textarea" /></div>

  </div>


<div className="Reflection"> 

 Reflection


</div>
<div><hr hr style={{height:"5px",backgroundColor:"grey", borderRadius:"7px"}}></hr></div>



<div style={{justifyContent:"center", textAlign:"center", margin:"0px 150px"}}>
    <div className="form-check" style={{backgroundColor:"white", margin:"20px", width:"500px", color:"grey"}}>
        <p>Introduction of the Task complete?</p>
      
        <input className="form-check-input"  style={{margin:"-10px 40px"}} type="radio" name="flexRadioGroup1" id="flexRadioDefault4_yes" />
        <label className="form-check-label" htmlFor="flexRadioDefault4_yes">
            No
        </label>
    
        <input className="form-check-input"  style={{margin:"-10px 40px"}} type="radio" name="flexRadioGroup1" id="flexRadioDefault4_no" />
        <label className="form-check-label" htmlFor="flexRadioDefault4_no">
            Yes
        </label>
    </div>

    <div className="form-check" style={{backgroundColor:"white", margin:"20px", width:"500px", color:"grey"}}>
        <p>Introduction of the Task complete?</p>
      
        <input className="form-check-input" 
         style={{margin:"-10px 40px"}} type="radio" name="flexRadioGroup2" id="flexRadioDefault5_yes" />
        <label className="form-check-label" htmlFor="flexRadioDefault5_yes">
            No nn
        </label>
    
        <input className="form-check-input"  onChange={handleRadioChange}  value="Yes" checked={selectedValue === "Yes"}style={{margin:"-10px 40px"}} type="radio" name="flexRadioGroup2" id="flexRadioDefault5_no" />
        <label className="form-check-label" htmlFor="flexRadioDefault5_no">
            Yes
        </label>
    </div>

    <div className="form-check" style={{backgroundColor:"white", margin:"20px", width:"500px", color:"grey"}}>
        <p>All Task Question Answer?</p>
      
        <input className="form-check-input" style={{margin:"-10px 40px"}} type="radio" name="flexRadioGroup6" id="flexRadioDefault5_yes" />
        <label className="form-check-label" htmlFor="flexRadioDefault6_yes">
            No
        </label>
    
        <input className="form-check-input" style={{margin:"-10px 40px"}} type="radio" name="flexRadioGroup6" id="flexRadioDefault6_no" />
        <label className="form-check-label" htmlFor="flexRadioDefault6_no">
            Yes
        </label>
    </div>
</div>


<div style={{width:"200px", margin:"20px 400px", height:"6vh"}} onClick={submitIncident} className='btn btn-outline-success'>Submit Task</div>
 
  </div>

)}

 

 </div>




</div>


          

     
    

        
        ):(
        
         <div className="display" data-aos="zoom-right">
        
            <div className='col-team  team1' >
          
           <div className='collarate'>
           <img id="img-cola" src="https://assets-global.website-files.com/64ad6f1aef87635bd23449f1/64df37ea45605ec049c3f465_life-sciences-value-prop-03-retention-p-800.jpg"/>
           

           </div>
           <div className="dd">
            <h2 id='soft'> Business Process Application software</h2>
           </div>
            
            </div>
            <div className='col-team team2' >
            <h1 id="tt">Collaborate with your team</h1>
           <p id="minorP"> Performance management, minus the stress<br></br>
ConnectTeam template library makes it easy for people teams to build, launch, and track task that employees and managers look forward to completing.</p>
      
            <button onClick={startUp}  id="start1">Get Started</button>
            </div>
         </div>
         
         )}
         
            
            
             
        
      
       {token ? ( 
        
        <div className='row_token'  >
          
       <div className='col-token2 token-liveChat' >
    <div className="scroll-content1">
<h6 id='receipt_header2' >Units</h6>
        <div className='receipt_display2'>
          
       {sumTotalUp}
       
        </div>

       </div>
      </div>
       <div className='col-token2 token-eLearning' >
        
      {/* <h6 id='receipt_header'>Receipts</h6>
       
       {salesTodayDataDisplay.map((item, index) => (
  <div className='receipt_display' key={index}>
    
    
    <ul style={{listStyle:"none"}}>
      <li> <span style={{color:"coral"}}>Name:</span>{item.Name}</li>
      <li> <span style={{color:"coral"}}>Date:</span>{item.Date}</li>
      <li><span style={{color:"coral"}}>Receipt_No:</span>{item.Receipt_No}</li>
      <li><span style={{color:"coral"}}>Status:</span>{item.Status}</li>
      <li><span style={{color:"coral"}}>Quantity:</span>{item.Quantity}</li>
      
      <li><span style={{color:"blue"}}>  TotalPrice:</span>{item.TotalPrice}</li>
      
    </ul>
     <hr style={{color:'white', fontSize:'4px'}}></hr>
  </div>
  
))} */}

    <div >
      
      <h4 style={{width:'300px', fontSize:'20px'}} >Activities</h4>
  
 <ul  style={{width:'20vw', margin:'25px 0px'}}>
  <li style={{ margin:'20px 0px'}} >Announcement <span  style={{color:" #774040", fontSize:"22px"}}><Icon className="icon-small icon1" icon="nimbus:marketing" /></span></li>
  <li style={{ margin:'20px 0px'}} onClick={appoint}>Appointments <span id="icon-small"  style={{color:" #774040", fontSize:"22px"}}><Icon  className="icon-small icon2" icon="icon-park:appointment" /></span></li> 
  <li style={{ margin:'20px 0px'}} onClick={marketing}>Work Schedules <span  style={{color:" #774040", fontSize:"22px"}}><Icon  className="icon-small icon3" icon="fa-solid:sms" /></span></li>
  <li style={{ margin:'20px 0px'}} onClick={socialMedia}>Social Marketing <span style={{color:" #774040", fontSize:"22px"}}><Icon  className="icon-small icon4" icon="zondicons:news-paper" /></span></li>
 </ul>
    </div>
      
       </div>
       
     <div className='col-token2 token-Meetings'>
      

      <h6  id='receipt_header2' style={{width:'20vw'}}>{Events}</h6>

       {coursel ? (
  
    
    <div style={{justifyContent:"center", textAlign:"center", margin:"20px 0px",height:"100%" ,heigh:'20vh' }}>
        {isAppointment && (
            <div className="appoint">
            
               
               <div className="appoint2" style={{width:'30vw', margin:'10px -100px 0px'}}>
               <div style={{ display:"flex", margin:'40px -10px 0px', flexDirection:"column" ,width:"25vw", justificationContent:"start", right:"20px"}}>
               <span className='btn btn-outline-warning' style={{margin:"0px 0px"}}>Select Person <Icon icon="ri:arrow-drop-down-line" /></span>
          <span className='renderBooking'>render</span>
               </div>
               <div style={{ display:"flex", flexDirection:"column", margin:"290px -120px", width:"100%"}}>

              <span> Date & Time  <DatePicker
        selected={selectedDate}
        className='outline-primary'
        onChange={handleDateChange}
        dateFormat="dd/MM/yyyy HH:mm"
        showTimeSelect
        // timeFormat="HH:mm"
        timeIntervals={15}
        timeCaption="Time"
      />
    </span>


            <span> 
            Message...
            <textarea 
              style={{width:"300px"}}
        className="outline-primary "
        // value={sendingMsg}
        // ref={inputRef} 
        //  onChange={handleTyping}
    onChange={(e) => setSendingMsg(e.target.value)}
        rows="4"
        cols="40"
      > </textarea></span>

      <span  onClick={Book} className='btn btn-outline-primary'>Book</span>
               </div>
               </div>
            </div>
        )}
        {emsMarketing && (
          
            <div>
              emsmkerting
            </div>
        )}
        {social && (
            <div>
                social Media
            </div>
        )}
        </div>
       ):(
       <div
  className="scroll-container"
  style={{
    margin: '50px -145px',
    placeItems: 'center',
    background: 'white',
    width: '70vh',
  }}
>
  <div className="scroll-content">
    {news.map((item, elem) => (
      <div key={elem} style={{ width: '100%' }}>
        <h6 style={{ width: '50vw', margin: '10px', fontSize: '20px', fontWeight: 'bold' }}>
          {item.Title}
        </h6>
        <div>
          <p style={{ margin: '15px', color: 'grey', fontSize: '17px' }}>
            {item.Content}
          </p>
          <img
            style={{ width: '300px', height: '200px', placeItems: 'center', margin: '5px' }}
            src={item.Image}
            alt={item.Title}
          />
          <p>{item.Description}</p>
        </div>
        <hr style={{ lineHeight: '2px' }} />
      </div>
    ))}
  </div>
</div>


        

       )}
      
      
      
    

       </div>
  
       
      
       </div>



       ):(  
        
        <div className='rowMe'  >
           
            <div className='col-team team2a' >
            <h1 id="tt" >Connect your Docs to workflows.
</h1>
           <p id="pp"> Document your business processes, then connect them to workflows with total context. Assign comments with action items, chat in real-time, share attachments, and never miss a beat with notifications that bring everything in one place.</p>
      
            
            </div>
            <div className='col-team  team1a' >
            
          <div className='collarate2' style={{ display:"flex", flexDirection:"row", margin:"10px", justifyContent:"center", alignItems:"center"}}>
          {/* <button to="/login" style={{ margin:"190px 0px"}} onClick={startUp}  id="start2a">Try for Free</button> */}
           
          
<div style={{width:'50%'}}><img id="img-cola" src='https://plus.unsplash.com/premium_photo-1661508620175-3ae20da61cda?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/> </div>
<div style={{width:'50%'}}>hello</div>
          </div>
           
           </div>
         </div>
       )}

{token ? (
  <div className='row4-token' style={{display:'none'}}    >
    <div className="token4 row4Token3">
      
      <h4 id="b" >Activities</h4>
    <hr></hr>
 <ul >
  <li>Announcement <span  style={{color:" #774040", fontSize:"22px"}}><Icon className="icon-small icon1" icon="nimbus:marketing" /></span></li>
  <li onClick={appoint}>Appointments <span id="icon-small"  style={{color:" #774040", fontSize:"22px"}}><Icon  className="icon-small icon2" icon="icon-park:appointment" /></span></li> 
  <li onClick={marketing}>Work Schedules                <span  style={{color:" #774040", fontSize:"22px"}}><Icon  className="icon-small icon3" icon="fa-solid:sms" /></span></li>
  <li onClick={socialMedia}>Social Marketing <span style={{color:" #774040", fontSize:"22px"}}><Icon  className="icon-small icon4" icon="zondicons:news-paper" /></span></li>
 </ul>
    </div>
    <div className="token4 row4Token4 " >
    <h4 id="event" style={{color:"white"}}>{Events}</h4>
    
    {coursel ? (
    <div style={{justifyContent:"center", textAlign:"center", margin:"20px 100px",height:"100%"}}>
        {isAppointment && (
            <div className="appoint">
            
               
               <div className="appoint2">
               <div style={{ display:"flex", flexDirection:"column" ,width:"100%", justificationContent:"start", right:"20px"}}>
               <span className='btn btn-outline-warning' style={{margin:"0px 0px"}}>Select Person <Icon icon="ri:arrow-drop-down-line" /></span>
          <span className='renderBooking'>render</span>
               </div>
               <div style={{ display:"flex", flexDirection:"column", margin:"0px 50px", width:"100%"}}>

              <span> Date & Time  <DatePicker
        selected={selectedDate}
        className='outline-primary'
        onChange={handleDateChange}
        dateFormat="dd/MM/yyyy HH:mm"
        showTimeSelect
        // timeFormat="HH:mm"
        timeIntervals={15}
        timeCaption="Time"
      />
    </span>


            <span> 
            Message...
            <textarea 
              style={{width:"300px"}}
        className="outline-primary "
        // value={sendingMsg}
        // ref={inputRef} 
        //  onChange={handleTyping}
    onChange={(e) => setSendingMsg(e.target.value)}
        rows="4"
        cols="40"
      > </textarea></span>

      <span  onClick={Book} className='btn btn-outline-primary'>Book</span>
               </div>
               </div>
            </div>
        )}
        {emsMarketing && (
          
            <div style={{margin:'100px 0px'}}>
              
            </div>
        )}
        {social && (
            <div>
                social Media
            </div>
        )}
    </div>
) : (
    <div className='slider' style={{width:"100%", height:"30vh"}}>
   
  
  <div className="slide-track" ref ={sliderRef} style={{width:"100%", height:"30vh",}} >
  
  
  <div className='slide'  style={{width:"200px"}} ><img className='imgSlide'   src="https://tse1.mm.bing.net/th?id=OIP.VFyC4NIVUDb0tCXB6Pu1OgHaCe&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse2.mm.bing.net/th?id=OIP.BYEEwaj177S0HkfwO12SKAHaFj&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse4.mm.bing.net/th?id=OIP.ChoKuKS3HJbUcDtJ8a0jpgHaEL&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse3.mm.bing.net/th?id=OIP.U8Qsga_hn-UdqO6PuzNPSAHaEK&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.VkxFtdfRLPIbksmAIF75pwHaE8&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.xkh7I4BdD1Ecf6nWsMTx2QHaHa&pid=Api&P=0&h=220"/></div>

  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.VkxFtdfRLPIbksmAIF75pwHaE8&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.xkh7I4BdD1Ecf6nWsMTx2QHaHa&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse2.mm.bing.net/th?id=OIP.zSvVisjWsE4yYtGaqQwXsgHaF7&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse1.mm.bing.net/th?id=OIP.VFyC4NIVUDb0tCXB6Pu1OgHaCe&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse2.mm.bing.net/th?id=OIP.BYEEwaj177S0HkfwO12SKAHaFj&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse4.mm.bing.net/th?id=OIP.ChoKuKS3HJbUcDtJ8a0jpgHaEL&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse3.mm.bing.net/th?id=OIP.U8Qsga_hn-UdqO6PuzNPSAHaEK&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.VkxFtdfRLPIbksmAIF75pwHaE8&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.xkh7I4BdD1Ecf6nWsMTx2QHaHa&pid=Api&P=0&h=220"/></div>

</div>




    </div>
)}




    </div>
  </div>
):(
         <div className='row4' >
           
           <div className='slider ' >
  
         <div className="slide-track" ref={sliderRef}  style={{height:"auto", backgroundColor:"white"}} >
         <div className="slide"><img className='imgSlide' src='https://tse1.mm.bing.net/th?id=OIP.9K0TEi9mdqQuiOCWHEQPlAHaDc&pid=Api&P=0&h=220'/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse1.mm.bing.net/th?id=OIP.VFyC4NIVUDb0tCXB6Pu1OgHaCe&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse2.mm.bing.net/th?id=OIP.BYEEwaj177S0HkfwO12SKAHaFj&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse4.mm.bing.net/th?id=OIP.ChoKuKS3HJbUcDtJ8a0jpgHaEL&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse3.mm.bing.net/th?id=OIP.U8Qsga_hn-UdqO6PuzNPSAHaEK&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.VkxFtdfRLPIbksmAIF75pwHaE8&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.xkh7I4BdD1Ecf6nWsMTx2QHaHa&pid=Api&P=0&h=220"/></div>

  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.VkxFtdfRLPIbksmAIF75pwHaE8&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.xkh7I4BdD1Ecf6nWsMTx2QHaHa&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse2.mm.bing.net/th?id=OIP.zSvVisjWsE4yYtGaqQwXsgHaF7&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse1.mm.bing.net/th?id=OIP.VFyC4NIVUDb0tCXB6Pu1OgHaCe&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse2.mm.bing.net/th?id=OIP.BYEEwaj177S0HkfwO12SKAHaFj&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse4.mm.bing.net/th?id=OIP.ChoKuKS3HJbUcDtJ8a0jpgHaEL&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide'  src="https://tse3.mm.bing.net/th?id=OIP.U8Qsga_hn-UdqO6PuzNPSAHaEK&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.VkxFtdfRLPIbksmAIF75pwHaE8&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.xkh7I4BdD1Ecf6nWsMTx2QHaHa&pid=Api&P=0&h=220"/></div>

  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.VkxFtdfRLPIbksmAIF75pwHaE8&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse3.mm.bing.net/th?id=OIP.xkh7I4BdD1Ecf6nWsMTx2QHaHa&pid=Api&P=0&h=220"/></div>
  <div className='slide'><img className='imgSlide' src="https://tse2.mm.bing.net/th?id=OIP.zSvVisjWsE4yYtGaqQwXsgHaF7&pid=Api&P=0&h=220"/></div>
         
         </div>
  
     
         

         </div>
          
          </div>
          )}
          
        {token ?(
          <div className="rowDisplay2" id="why" style={{marginTop:"1700px"}}>
          
            <div className="rowDis " >
            
            
            <div className='media first' data-aos="flip-right" >
            <div><span><Icon id='icon-2' icon="mdi:computer" /></span></div>
             <div >Get more from your Endpoints</div></div>

            <div className="media rowDis4" data-aos="zoom-in" style={{marginLeft:"13px"}}>
             <div><span><Icon  id="icon-3" icon="material-symbols:cleaning-bucket" /></span></div>
            <p  style={{ marginLeft:"-12px"}}>Customize cleaning to your business </p>
            </div>
            
            <div className="media rowDis4"  >
            
  <div className='col-5 last'>
    
    <div><span><Icon onClick={ChatDisplay} id="jamMessage" style={{ color:"#1d1160" ,fontSize:"75px",margin:"0px 30px "}} icon="jam:messages-f" /> Help desk</span></div>
  
  </div>

 
  {isVisiblechat &&( 
    <div className='CHAT' style={{margin:"10px 170px", height:"20vh" ,zIndex:"10000" }} >
    <segment > 
    <p  style={{margin:"10px 0px", position:"absolute", zIndex:"10", right:"100px"}}></p>
      <ChatBot id="chabotz" flow= {flow} style={{zIndex:'1000'}}   />
    </segment>
  </div>
)} 
  
        
            </div>

           
            </div>
      

        
          </div>
        ):(
          <div className="rowDisplay23"  >
          
        <div> <img id="ppImage" src="https://electricui.com/static/26bbca20980ee1b16b1bd8708998b8b0/BarChart-spectrometer-axis-desktop.png" /></div>
        {/* <div> <img id="ppImage" src="https://assets.barchart.com/img/trading-strategies.png" /></div> */}
        <div> <img  id="ppImage" src="https://blog.cloudxlab.com/wp-content/uploads/2021/01/Cover-1.png"  /></div>
        
     </div>


         
        )}

        {token? (null):(
          <div className='showCase'>
           <div id="girl-bg"> <img id='girl' src="https://images.unsplash.com/photo-1524508762098-fd966ffb6ef9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/></div>
          
          <div className='block'>
            <h6 style={{color:"#000" , margin:"22px auto"}}>Access from Any point <Icon  style={{fontSize:"20px",color:"blue"}}icon="fluent-emoji-high-contrast:check-mark-button" /></h6>
            <hr></hr>
            <p>It allows you to access its data and functions  via web from any place or device</p>
          </div>
          <div className='block'>
            <h6 style={{color:"#000" , margin:"22px auto"}}>Simplicity and ease of use <Icon  style={{fontSize:"20px", color:"blue"}}icon="fluent-emoji-high-contrast:check-mark-button" /></h6>
            <hr></hr>
            <p>Adapts to your needs quickly. Business apps can help companies increasing productivity, and create effective loyalty programs  </p>
          </div>
          <div className='block'>
            <h6 style={{color:"#000" , margin:"22px auto"}}>ConnectTeam News<Icon  style={{fontSize:"20px" , color:"blue"}}icon="fluent-emoji-high-contrast:check-mark-button" /></h6>
            <hr></hr>
            <p>It allows you to access its data and functions  via web from any place or device</p>
          </div>
          <ChatBot id="chabotz" flow= {flow} style={{zIndex:'1000'}}   />
          </div>
          
        )}
 
   {token ? (null):(
    <div className='row4-slide' >
          
           <div className='slider ' >
  
         <div className="slide-track" ref={sliderRef} >
         <div className="slide"><img className='imgSlide' src='https://www.nutria.gr/wp-content/uploads/2023/06/ANALYSIS_HORECA_GOLD_SUNFLOWER-OIL.png'/></div>
  <div className='slide'><img className='imgSlide'  src="https://www.eligos.gr/images/a_LAMPERO_1LT_ALL_.png"/></div>
  <div className='slide'><img className='imgSlide'  src="https://images.jdmagicbox.com/quickquotes/images_main/-0bzn11aw.png"/></div>
  <div className='slide'><img className='imgSlide' src="https://imartgrocersph.com/wp-content/uploads/2020/09/Del-Monte-Tomato-Paste-70g.png"/></div>
  <div className='slide'><img className='imgSlide'  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStyCbDq9_owocGvJUXTqjFI2VvQYs4_C0r3HibhAqyrNQtC3xjHrEfyWoGBCzsnFhj_6k&usqp=CAU"/></div>
  <div className='slide'><img className='imgSlide' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRONkilN4f4H_En5axGRYqlLxlhfTr3lge4YojFLixFNsi6-KjfAEBSknYGkg6S_qP6yo0&usqp=CAU"/></div>
  <div className='slide'><img className='imgSlide' src="https://littleitalyltd.com/cdn/shop/products/Spaghetti_int_500g_sx.png?v=1744288517"/></div>
  <div className='slide'><img className='imgSlide'  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbWQGBP5MgmMkAEFEmITwAR577NbaVt7JjFBogDyZgX8I_9KuEfp_loDSHjkYZWUYTLg&usqp=CAU"/></div>
  <div className='slide'><img className='imgSlide'  src="https://vifon.com.vn/vnt_upload/product/mi/roma-mi-spaghetti-sot-ca-chua-goi-120g.png"/></div>
  <div className='slide'><img className='imgSlide' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKiP34AeGA9NmdKUMGNll9OS6bYEc48Q9IEEnzxE5OfksvcL9UNHO0P9djP4Lq2gjL3Xo&usqp=CAU"/></div>
  <div className='slide'><img className='imgSlide'  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSWmnxbIk5pBgWsZs0Q29MHHGDXMwQ5e0ifQ&s"/></div>
  <div className='slide'><img className='imgSlide' src="https://s3.eu-central-1.amazonaws.com/w4ve/kritikos/products/1727965951_42017.jpg"/></div>
  <div className='slide'><img className='imgSlide' src="https://s3.eu-central-1.amazonaws.com/w4ve/kritikos/products/1650529454_42092.jpg"/></div>

  <div className='slide'><img className='imgSlide' src="https://s3.eu-central-1.amazonaws.com/w4ve/kritikos/products/1750330322_704536.jpg"/></div>
  <div className='slide'><img className='imgSlide' src="https://s3.eu-central-1.amazonaws.com/w4ve/kritikos/products/1706257491_67339.jpg"/></div>
  
  <div className='slide'><img className='imgSlide' src="https://www.greekfoodtales.com/wp-content/uploads/2023/09/Tonosalata-Trata-Kapnistos-Tonos-Fakes-1-300x196.png"/></div>
  <div className='slide'><img className='imgSlide' src="https://yufoodsco.com/cdn/shop/files/Picture2.png?v=1701949471"/></div>
  <div className='slide'><img className='imgSlide' src="https://horizon.com/wp-content/uploads/fat-free-milk-v2.png"/></div>
         </div>
  
     
         

         </div>
          
          </div>
    
   )}

        {token ?(
          null
        ):(
          <div className='col-teamVideo rowDis2' >
        
        <video 
  id="video" 
  src={Video} 
  type="video/webm" 
  autoPlay 
  muted 
  playsInline 
  loop 
  style={{ height: "60vh", marginTop: "170px" }}
/>

        
        </div>
        )}
         
        {token? (
         <div className="phoneSlide23">
         <div className='slider '  >
  
  <div className="slide-track" ref={sliderRef}  >
  <div className="slide"><img className='imgSlide' src='https://www.nutria.gr/wp-content/uploads/2023/06/ANALYSIS_HORECA_GOLD_SUNFLOWER-OIL.png'/></div>
  <div className='slide'><img className='imgSlide'  src="https://www.eligos.gr/images/a_LAMPERO_1LT_ALL_.png"/></div>
  <div className='slide'><img className='imgSlide'  src="https://images.jdmagicbox.com/quickquotes/images_main/-0bzn11aw.png"/></div>
  <div className='slide'><img className='imgSlide' src="https://imartgrocersph.com/wp-content/uploads/2020/09/Del-Monte-Tomato-Paste-70g.png"/></div>
  <div className='slide'><img className='imgSlide'  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStyCbDq9_owocGvJUXTqjFI2VvQYs4_C0r3HibhAqyrNQtC3xjHrEfyWoGBCzsnFhj_6k&usqp=CAU"/></div>
  <div className='slide'><img className='imgSlide' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRONkilN4f4H_En5axGRYqlLxlhfTr3lge4YojFLixFNsi6-KjfAEBSknYGkg6S_qP6yo0&usqp=CAU"/></div>
  <div className='slide'><img className='imgSlide' src="https://littleitalyltd.com/cdn/shop/products/Spaghetti_int_500g_sx.png?v=1744288517"/></div>
  <div className='slide'><img className='imgSlide'  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbWQGBP5MgmMkAEFEmITwAR577NbaVt7JjFBogDyZgX8I_9KuEfp_loDSHjkYZWUYTLg&usqp=CAU"/></div>
  <div className='slide'><img className='imgSlide'  src="https://vifon.com.vn/vnt_upload/product/mi/roma-mi-spaghetti-sot-ca-chua-goi-120g.png"/></div>
  <div className='slide'><img className='imgSlide' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKiP34AeGA9NmdKUMGNll9OS6bYEc48Q9IEEnzxE5OfksvcL9UNHO0P9djP4Lq2gjL3Xo&usqp=CAU"/></div>
  <div className='slide'><img className='imgSlide'  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSWmnxbIk5pBgWsZs0Q29MHHGDXMwQ5e0ifQ&s"/></div>
  <div className='slide'><img className='imgSlide' src="https://s3.eu-central-1.amazonaws.com/w4ve/kritikos/products/1727965951_42017.jpg"/></div>
  <div className='slide'><img className='imgSlide' src="https://s3.eu-central-1.amazonaws.com/w4ve/kritikos/products/1650529454_42092.jpg"/></div>

  <div className='slide'><img className='imgSlide' src="https://s3.eu-central-1.amazonaws.com/w4ve/kritikos/products/1750330322_704536.jpg"/></div>
  <div className='slide'><img className='imgSlide' src="https://s3.eu-central-1.amazonaws.com/w4ve/kritikos/products/1706257491_67339.jpg"/></div>
  
  <div className='slide'><img className='imgSlide' src="https://www.greekfoodtales.com/wp-content/uploads/2023/09/Tonosalata-Trata-Kapnistos-Tonos-Fakes-1-300x196.png"/></div>
  <div className='slide'><img className='imgSlide' src="https://yufoodsco.com/cdn/shop/files/Picture2.png?v=1701949471"/></div>
  <div className='slide'><img className='imgSlide' src="https://horizon.com/wp-content/uploads/fat-free-milk-v2.png"/></div>


  </div>


  

  </div>
         </div>
        ):(

          <div  className="stayHead" >
          <div className='col-teamHead  rowDis1' style={{boxShadow:" 3px 5px 3px 3px rgba(44,31,31,.3)", background:"none"}} >
      
       
      <h1 id='stay' style={{color:"black"}}>Stay ahead of what’s next</h1>
      <p  id='text_p' style={{padding:"2px" ,color:"black"}}> Organize your work, reminders, and <br></br>calendar events all from your  personalized Home.</p>
      <img id='imgDis' src="https://clickup.com/assets/home-test/stay-ahead.png"/>
      
<ChatBot  flow= {flow} style={{zIndex:'1000'}}   />
     
       </div>

       <div  className="col-teamHead  stopHead" id="stop" style={{boxShadow:" 3px 5px 3px 3px rgba(44,31,31,.3)", background:"none"}} > 
       
      <h1  style={{color:"black"}}>Stay ahead of what’s next</h1>
      <p  style={{padding:"2px" ,color:"grey", font:"20px Cambria, Cochin, Georgia, Times, 'Times New Roman', serif"}}> Organize your work, reminders, and <br></br>calendar events all from your  personalized Home.</p>
      <img id='imgDis'  src="https://images.pexels.com/photos/2422293/pexels-photo-2422293.jpeg?cs=srgb&dl=pexels-jopwell-2422293.jpg&fm=jpg"/> 
        

       
      </div>
       </div>
        )}
    
{token? (
  <div className="row20" style={{boxShadow:"none" ,background:"none"}}>
  <div className='dataPie'>
  <div class=" dataPie barChart">
  <h3 style={{boxShadow:"none"}}>Sales Progress</h3>
  <ResponsiveContainer>
  <BarChart width={200} height={400} data={dataBarChat}>
        {/* <CartesianGrid strokeDasharray="0 0" /> */}
        <XAxis dataKey="name" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Legend />
        <Bar dataKey="orders" name="Orders">
          {dataBarChat.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={
                entry.orders === maxOrders
                  ? HIGHLIGHT_COLOR
                  : COLORS[index % COLORS.length]
              }
            />
          ))}
        </Bar>
      </BarChart>

  </ResponsiveContainer>
  
</div>



<div class=" dataPie pieChat">

<h3> Goods Ordered</h3>
<ResponsiveContainer>
<PieChart width={100} height={500}>
  <Pie
    data={dataPieChart}
    dataKey="orders"
    nameKey="name"
    cx="50%"
    cy="50%"
    outerRadius={150}
    fill="#8884d8"
    label
  >
    {dataPieChart.map((entry, index) => (
      <Cell
        key={`cell-${index}`}
        fill={entry.value === maxValue ? HIGHLIGHT_COLOR : COLORS[index % COLORS.length]}
      />
    ))}
  </Pie>
  <Tooltip />
  <Legend />
</PieChart>
</ResponsiveContainer>
</div>
</div>

  </div>
):(
    <div className='row20 ' style={{width:"90%", padding:"2px" ,height:"auto"}} >
    <p id="row20-p">The comfort of home can't be beat.Home Care services let people flourish in the everyday life they already known and love-while getting  a little help to stay independent 
            and mobile.Local Home insted Office seek to provide personalized care plans that can offer support to family memberrs and help keep those strong family bonds intact</p> 
    </div>
    )}
        
         {token ? (
         <div className='footerPhone22'>
          <h2 style={{ textAlign:"center", margin:"20px auto 0px ", fontSize:"20px", fontWeight:"bolder"}}>Connecting Working Team Together</h2>
          <h5 style={{ textAlign:"center", color:"grey", width:"auto", margin:"20px auto 10px ", fontSize:"12px",  }}> Events | Meetings | WorkingForce |Ease</h5>

          <div  style={{display:"grid",  display:"flex",gridAutoColumns:" 60% 30%" ,margin:"20px 10px 10px 10px"}}>
           <div className="phoneMenu">
            <div className='footor-menu23'>About us</div>
            <div className='footor-menu23'>Advertise</div>
            <div className='footor-menu23'>Write us</div>
            <div className='footor-menu23'>Submit News</div>
            <div className='footor-menu23'>Badges</div>
            <div className='footor-menu23'>Blogs</div>
            <div className='footor-menu23'>News</div>
            <div className='footor-menu23'>Privacy & Policy</div>
            <div className='footor-menu23'>Contact Us</div>
            

           </div>
           <div className='phoneIcon'>
           {/* <h5>Follow Us</h5> */}
           <div className='footor-icons'><Icon style={{color:"grey" , marginRight:"7px"}}  icon="akar-icons:facebook-fill" /> facebook</div>
           <div className='footor-icons'><Icon style={{color:"grey" , marginRight:"7px"}} icon="icomoon-free:youtube" />Youtube</div>
           <div className='footor-icons'><Icon  style={{color:"grey" , marginRight:"7px"}} icon="ri:instagram-fill" />Instagram</div>
            <div className='footor-icons'><Icon style={{color:"grey" , marginRight:"7px"}} icon="fa-brands:linkedin" />Linkedin</div>
            <div className='footor-icons'><Icon style={{color:"grey" , marginRight:"7px"}} icon="pajamas:twitter" />Twitter</div>
            <div className='footor-icons'><Icon style={{color:"grey" , marginRight:"7px"}} icon="ic:baseline-rss-feed" />RSS</div>
           </div>
          </div>
          <div><b id="b1">@copyRight||Zack.com</b></div>
         </div>):(
          <div className='footerPhone'>
          <h2 style={{ textAlign:"center", margin:"20px auto 0px ", fontSize:"20px", fontWeight:"bolder"}}>Connecting Working Team Together</h2>
          <h5 style={{ textAlign:"center", color:"grey", width:"auto", margin:"20px auto 10px ", fontSize:"12px",  }}> Events | Meetings | WorkingForce |Ease</h5>

          <div  style={{display:"grid",  display:"flex",gridAutoColumns:" 60% 30%" ,margin:"20px 10px 10px 10px"}}>
           <div className="phoneMenu">
            <div className='footor-menu23'>About us</div>
            <div className='footor-menu23'>Advertise</div>
            <div className='footor-menu23'>Write us</div>
            <div className='footor-menu23'>Submit News</div>
            <div className='footor-menu23'>Badges</div>
            <div className='footor-menu23'>Blogs</div>
            <div className='footor-menu23'>News</div>
            <div className='footor-menu23'>Privacy & Policy</div>
            <div className='footor-menu23'>Contact Us</div>
            

           </div>
           <div className='phoneIcon'>
           {/* <h5>Follow Us</h5> */}
           <div className='footor-icons'><Icon style={{color:"grey" , marginRight:"7px"}}  icon="akar-icons:facebook-fill" /> facebook</div>
           <div className='footor-icons'><Icon style={{color:"grey" , marginRight:"7px"}} icon="icomoon-free:youtube" />Youtube</div>
           <div className='footor-icons'><Icon  style={{color:"grey" , marginRight:"7px"}} icon="ri:instagram-fill" />Instagram</div>
            <div className='footor-icons'><Icon style={{color:"grey" , marginRight:"7px"}} icon="fa-brands:linkedin" />Linkedin</div>
            <div className='footor-icons'><Icon style={{color:"grey" , marginRight:"7px"}} icon="pajamas:twitter" />Twitter</div>
            <div className='footor-icons'><Icon style={{color:"grey" , marginRight:"7px"}} icon="ic:baseline-rss-feed" />RSS</div>
           </div>
          </div>
          <div><b id="b1">@copyRight||Zack.com</b></div>
         </div>
         )}
         

        </>
     );
}

export default Display;
