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
		setTimeout(seekRandomTime, 30 * 1000);
	}
}());