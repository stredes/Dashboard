import React from "react";
import NavbarPrincipal from "./components/navbar";
import SideMenuPrincipal from "./components/sidemenu";
import FooterPrincipal from "./components/footer";
import KpiPrincipal from "./components/kpis";
function Dashboard(){
    return(
       <div>
            <NavbarPrincipal/>
            <SideMenuPrincipal/>
            <FooterPrincipal/>
            <KpiPrincipal/>
       </div>
        
    );
}

export default Dashboard;