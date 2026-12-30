
import reactImg from '../src/assets/react.svg'
import Course from './course'


export default function person(){
     const name = "Krish Mahajan"
    const age = 21
    const addr = "Jammu"
    return <div>
        <div>
            <img className="person-avatar" src={reactImg} width={120}/>
            <h2>{name.toUpperCase()}</h2>
            Age: {age + 1}<br/>
            Address: {addr}
            <hr/>
            <div className="course-list">
                <Course title="MERN Full Stack" duration={80} fees={14000.0}/>
                <Course title="Java Full Stack" duration={120} fees={18000.0}/>
                <Course title="Agentic AI" duration={60} fees={12000.0}/>
                <Course title="Device Drivers" duration={150} fees={24000.0}/>
            </div>
        </div>
    </div>

}