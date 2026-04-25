import Marquee from "react-fast-marquee";

const news=[
    {
        
        _id:1,
        title:"This is BreakingNews",
    }, {
            _id:2,
        title:"This is BreakingNews",
    }
]
 
export default function BreakingNews() {
  return (
    <div className="flex justify-center items-center gap-4 bg-gray-200 py-4 px-2 container mx-auto mb-10">
        <button className="btn bg-pink-700 text-white">Latest News</button>
        <Marquee pauseOnHover={true} speed={300}>
            {news.map((n)=>{
                return <span key={n._id}>{n.title}</span>
            })}
        </Marquee>
     
    </div>
  );
}