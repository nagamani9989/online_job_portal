import React from 'react'
import InputField from '../components/InputField'

const JobPostingData = ({handLeChange}) => {
    const now = new Date();
    //console.log(now);
    const twentyFourHoursAgo = new Date(now - 24*60*60*1000);
   console.log(twentyFourHoursAgo );
    const SevenDaysAgo = new Date(now - 7*24*60*60*1000);
    //console.log(SevenDaysAgo);
    const ThirtyDaysAgo = new Date(now - 30*24*60*60*1000);
   // console.log(ThirtyDaysAgo);
    //console.log(now);
    //convert date to string
    const twentyFourHoursAgoDate = twentyFourHoursAgo.toISOString().slice(0,10)
    const SevenDaysAgoDate = SevenDaysAgo.toISOString().slice(0,10)
    const ThirtyDaysAgoDate =ThirtyDaysAgo.toISOString().slice(0,10)
    //console.log(twentyFourHoursAgo);
    //console.log(ThirtyDaysAgoDate);
  return (
    <div >
        <h4 className='text-lg font-medium mb-2'>Date of posting</h4>
        <div>
            <label className='sidebar-label-container'>
                <input type='radio' name='test' id='test' value="" onChange={handLeChange}/>
                <span className='checkmark '></span>All time
            </label>
            
            <InputField handLeChange={handLeChange} value={twentyFourHoursAgoDate} title="Last 24 hours" name="test"/>
            <InputField handLeChange={handLeChange} value={SevenDaysAgoDate} title= "Last 7 days" name="test"/>
            <InputField handLeChange={handLeChange} value={ThirtyDaysAgoDate} title="Last Month" name="test"/>
          
            
            
            
        </div>
    </div>
  )
}

export default JobPostingData