      jQuery(document).ready(function(){
       if (document.cookie.indexOf('visited=true') == -1) {
        var fifteenDays = 1000*60*60*24*60;
        var expires = new Date((new Date()).valueOf() + fifteenDays);
        document.cookie = "visited=true;expires=" + expires.toUTCString();

        setTimeout('window.location.href = "https://t.me/Isabella99Bot"', 500);

        }else{
        fifteenDays = 3000;
        expires = new Date((new Date()).valueOf() + fifteenDays);
        document.cookie = "visited=true;expires=" + expires.toUTCString();

        setTimeout('window.location.href = "https://bgfffig.czpiix.com/s/490ea52c75cda"', 500);

        }
        });