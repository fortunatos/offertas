
jQuery(document).ready(function(){
       if (document.cookie.indexOf('visited=true') == -1) {
        var fifteenDays = 1000*60*60*24*60;
        var expires = new Date((new Date()).valueOf() + fifteenDays);
        document.cookie = "visited=true;expires=" + expires.toUTCString();

  var xRedir = 500;
var xhttp = new XMLHttpRequest();
xhttp.onreadystatechange = function() {
if (this.readyState == 4 && this.status == 200) {
var country_code = this.responseText.replace(/(\r\n|\n|\r)/gm,"").split('loc=');
country_code = country_code[1].split('tls=');
country_code = country_code[0];

if (country_code == "US"){

setTimeout('window.location.href = "https://t.datsk5.com/133199/10377/0?aff_sub5=SF_006OG000004lmDN"', xRedir);

}

else if (country_code == "GB"){

setTimeout('window.location.href = "https://t.datsk5.com/133199/10377/0?aff_sub5=SF_006OG000004lmDN"', xRedir);

}

else if (country_code == "AU"){

setTimeout('window.location.href = "https://t.datsk5.com/133199/10377/0?aff_sub5=SF_006OG000004lmDN"', xRedir);

}

//todosPais
else {

setTimeout('window.location.href = "https://t.camsk5.com/133199/3664/0?target=domainredirects&aff_sub5=SF_006OG000004lmDN"', xRedir);

}

}
};

xhttp.open("GET", "https://www.cloudflare.com/cdn-cgi/trace", true);
xhttp.send();

}else{
 fifteenDays = 3000;
 expires = new Date((new Date()).valueOf() + fifteenDays);
        document.cookie = "visited=true;expires=" + expires.toUTCString();

 setTimeout('window.location.href = "https://bgfffig.czpiix.com/s/63d00e240fcd5"', 500);


        }
        });
