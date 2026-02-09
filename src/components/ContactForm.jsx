import React from "react";

const ContactForm = () => {      //constant with component name 
    return(                      
        <div>
            <form>
                <input type="text" placeholder='Name'/>         //placeholder - holds the name as input untill the user change it.
                <br />
                <input type="email" placeholder='Email'/>
                <br />
                <textarea placeholder='message'></textarea>
                <br />
                <button type='submit'>submit</button>
            </form>
        </div>
    )
}

export default ContactForm          //outside the function 