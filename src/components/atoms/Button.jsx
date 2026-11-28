import React from "react";

function Button({ onClick, children, className = "button-detail", disabled, type = "button" }) {
    
    return(
        <button onClick={onClick} className={className} disabled={disabled} type={type}>
            {children}
        </button>
    );
}

export default Button;