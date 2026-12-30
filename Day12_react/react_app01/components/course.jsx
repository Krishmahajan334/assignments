export default function Course({title,duration,fees}){

    return <div className="course-card">
        <h5>{title}</h5>
        <div>Duration: {duration} Hours</div>
        <div>Fees: Rs. {fees}/-</div>
        </div>
}