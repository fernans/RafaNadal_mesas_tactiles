var timetikcid=-1;
function reset(mins) {
    reset_cancel();
	if (mins==undefined) mins=2;
    timetikcid=setTimeout(timehome, mins*60*1000);    // 180000 = 3 minutos (3*60*1000 minutos a segundos a milisegundos)
};

function reset_cancel() {
    clearTimeout(timetikcid);
};

function timehome() {
    window.location="/index.html";
};

