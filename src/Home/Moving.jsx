

// // import Carousel from 'react-bootstrap/Carousel';

// // import { useEffect } from 'react';
// // import axios from 'axios';
// // import { useState } from 'react';

// // function RecentEvent() {

// //   const[loading, setIsLoading]=useState(false)
// //   const[eventdata,setEventdata]=useState()

// //   useEffect(() => {
// //     const fetchDataExco = async () => {
// //       try {
// //         const response = await axios.get("https://taiwoakinpennu2.pythonanywhere.com/event/");
// //         setEventdata(response.data);
// //         setIsLoading(false);
        
// //       } catch (error) {
// //         // Handle errors if needed
// //         console.error("Error fetching data:", error);
// //         setIsLoading(false);
// //       }
// //     };

// //     fetchDataExco();
// //   }, []);

// //   return (
// //    <section className='container-fluid'   style={{ width: "21rem", height:'21rem'}}>
// //      <Carousel  indicators={false}>
// //       {eventdata?.map((el)=><Carousel.Item key={el.id}>
// //         <div >
// //         <img src={el.photo} 
       
// //         style={{ width: "13rem", height:'13rem'}}
// //         alt="..."
// //         />
// //         </div>
        
// //         <Carousel.Caption  style={{position:'relative' , marginTop:"1.2rem" , marginRight:"6rem", color:'dark'}}>
          
// //           <p  className='fs-5 text-dark text-bold' >{el.title}</p>
// //         </Carousel.Caption>
// //       </Carousel.Item>)}
    
      
// //     </Carousel>

// //    </section>
// //   );
// // }

// // export default  RecentEvent;

// import Carousel from 'react-bootstrap/Carousel';
// import { useEffect } from 'react';
// import axios from 'axios';
// import { useState } from 'react';

// function RecentEvent() {
//   const [loading, setIsLoading] = useState(false);
//   const [eventdata, setEventdata] = useState();

//   useEffect(() => {
//     const fetchDataExco = async () => {
//       try {
//         const response = await axios.get("https://taiwoakinpennu2.pythonanywhere.com/event/");
//         setEventdata(response.data);
//         setIsLoading(false);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//         setIsLoading(false);
//       }
//     };

//     fetchDataExco();
//   }, []);

//   const lastThree = eventdata?.slice(-9);

//   return (
//     <section className="container-fluid" style={{ width: "21rem", height: "auto" }}>
//       <Carousel
//         indicators={false}
//         nextIcon={
//           <span
//             className="carousel-control-next-icon"
//             style={{ filter: "invert(1)" }}
//             aria-hidden="true"
//           ></span>
//         }
//         prevIcon={
//           <span
//             className="carousel-control-prev-icon"
//             style={{ filter: "invert(1)" }}
//             aria-hidden="true"
//           ></span>
//         }
//       >
//         {lastThree?.map((el) => (
//           <Carousel.Item key={el.id}>
//             <div
//               style={{
//                 width: "100%",
//                 backgroundColor: "#fff",
//                 borderRadius: "1rem",
//                 boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
//                 overflow: "hidden",
//                 textAlign: "center",
//               }}
//             >
//               <img
//                 src={el.photo}
//                 alt="event"
//                 style={{
//                   width: "100%",
//                   height: "13rem",
//                   objectFit: "cover",
//                   borderRadius: "1rem 1rem 0 0",
//                 }}
//               />
//               <div
//                 style={{
//                   padding: "1rem",
//                   backgroundColor: "#f8f9fa",
//                   borderRadius: "0 0 1rem 1rem",
//                   textAlign: "center",
//                 }}
//               >
//                 <p
//                   style={{
//                     color: "#333",
//                     fontSize: "1rem",
//                     fontWeight: "bold",
//                     margin: "0",
//                     wordWrap: "break-word",
//                   }}
//                 >
//                   {el.title}
//                 </p>
//               </div>
//             </div>
//           </Carousel.Item>
//         ))}
//       </Carousel>
//     </section>
//   );
// }

// export default RecentEvent;


import Carousel from 'react-bootstrap/Carousel';
import { useEffect } from 'react';
import axios from 'axios';
import { useState } from 'react';

function RecentEvent() {
  const [loading, setIsLoading] = useState(false);
  const [eventdata, setEventdata] = useState();

  useEffect(() => {
    const fetchDataExco = async () => {
      try {
        const response = await axios.get("https://taiwoakinpennu2.pythonanywhere.com/event/");
        setEventdata(response.data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setIsLoading(false);
      }
    };

    fetchDataExco();
  }, []);

  const lastThree = eventdata?.slice(-9);

  return (
    <section 
      className="container-fluid px-2 px-md-3" 
      style={{ 
        maxWidth: "600px", 
        height: "auto",
        margin: "0 auto"
      }}
    >
      <Carousel
        indicators={false}
        nextIcon={
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              width: "40px",
              height: "40px",
              background: "rgba(0, 0, 0, 0.7)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="white" 
              strokeWidth="3"
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </span>
        }
        prevIcon={
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              width: "40px",
              height: "40px",
              background: "rgba(0, 0, 0, 0.7)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="white" 
              strokeWidth="3"
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </span>
        }
      >
        {lastThree?.map((el) => (
          <Carousel.Item key={el.id}>
            <div
              style={{
                width: "100%",
                backgroundColor: "#fff",
                borderRadius: "1rem",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                overflow: "hidden",
                textAlign: "center",
              }}
            >
              <img
                src={el.photo}
                alt="event"
                style={{
                  width: "100%",
                  height: "clamp(250px, 50vw, 400px)",
                  objectFit: "cover",
                  borderRadius: "1rem 1rem 0 0",
                }}
              />
              <div
                style={{
                  padding: "1.5rem 1rem",
                  backgroundColor: "#f8f9fa",
                  borderRadius: "0 0 1rem 1rem",
                  textAlign: "center",
                  minHeight: "80px",
                }}
              >
                <p
                  style={{
                    color: "#333",
                    fontSize: "clamp(0.9rem, 2.5vw, 1.1rem)",
                    fontWeight: "bold",
                    margin: "0",
                    wordWrap: "break-word",
                    lineHeight: "1.4",
                  }}
                >
                  {el.title}
                </p>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
      
      <style jsx>{`
        .carousel-control-prev,
        .carousel-control-next {
          width: 50px !important;
          opacity: 1 !important;
        }
        
        .carousel-control-prev:hover span,
        .carousel-control-next:hover span {
          background: rgba(0, 0, 0, 0.9) !important;
          transform: scale(1.1);
          transition: all 0.3s ease;
        }
        
        @media (max-width: 576px) {
          .carousel-control-prev,
          .carousel-control-next {
            width: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}

export default RecentEvent;
