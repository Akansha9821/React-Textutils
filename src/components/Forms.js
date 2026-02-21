import React, { useState } from 'react';

export default function Forms() {
    const [text, setText] = useState('');

    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText);
    };

    const handleLowerClick = () => {
        let newText = text.toLowerCase();
        setText(newText);
    };

    const cleartext = () => {
        setText('');
    };

    const removespace = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "))
    }
    
    // FIX: Changed name to copytext (lowercase t) to match the button's onClick
    const copytext = async () => {
        try {
            const textElement = document.getElementById("exampletextbox");
            textElement.select();
            textElement.setSelectionRange(0, 99999); 
            await navigator.clipboard.writeText(textElement.value);
            // Optional: Give the user feedback
            alert("Copied to clipboard!");
        } catch (err) {
            console.error("Failed to copy: ", err);
        }
    };

    const handleOnChange = (event) => {
        setText(event.target.value);
    };

    return (
        <>
        <div className="container mt-3">
            <div className="mb-3">
                <label htmlFor="exampletextbox" className="form-label">Writing TextBox</label>
                <textarea 
                    className="form-control mb-3" 
                    value={text} 
                    onChange={handleOnChange} 
                    id="exampletextbox" 
                    rows="8"
                ></textarea>
                
                <button type="button" className="btn btn-primary btn-lg mx-2" onClick={handleUpClick}>Convert UpperCase</button>
                <button type="button" className="btn btn-primary btn-lg mx-2" onClick={handleLowerClick}>Convert LowerCase</button>
                <button type="button" className="btn btn-primary btn-lg mx-2" onClick={cleartext}>Clear Text</button>
                <button type="button" className="btn btn-primary btn-lg mx-2" onClick={copytext}>Copy Text</button>
                <button type="button" className="btn btn-primary btn-lg mx-2" onClick={removespace}>Remove Extra Space</button>
            </div>
        </div>
        <div className="container mt-3">
            <h3>Your Text Summary</h3>
            {/* Added filter to prevent "1 word" showing when box is empty */}
             <p>{text.split(/\s+/).filter((element) => element.length !== 0).length} Words, {text.length} characters</p>
             <p>{0.008 * text.split(" ").filter((element) => element.length !== 0).length} Minutes Read</p>
             <h2>Preview</h2>
             <p>{text.length > 0 ? text : "Enter something in the textbox above to preview it here"}</p>
        </div>
    </>
    );
}
