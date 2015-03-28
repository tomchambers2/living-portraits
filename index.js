(function() {
	var video = document.getElementById('video');
	var duration;

	video.onloadedmetadata = function() {
		duration = video.duration;
		seekRandomTime();
	};

	function seekRandomTime() {
		var newTime = Math.random() * duration;
		video.currentTime = newTime;
		console.log("new time:",newTime,video.currentTime);
		setName(newTime);
		setTimeout(seekRandomTime, 30 * 1000);
	}

	function greyAllNames() {
		document.getElementById('michael').className = "disabled";
		document.getElementById('matt').className = "disabled";
		document.getElementById('david').className = "disabled";
	}

	function wakeUp(name) {
		document.getElementById(name).className = "";
	}

	function setName(timeInSeconds) {
		if (timeInSeconds < 562) {
			greyAllNames();
			wakeUp('michael');
			return;
		}
		if (timeInSeconds < 1133) {
			greyAllNames();
			wakeUp('matt');
			return;
		}
		greyAllNames();
		wakeUp('david');
		return;
	}
}());