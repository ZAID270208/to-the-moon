$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});
$('document').ready(function(){
		var vw;
		$(window).resize(function(){
				 vw = $(window).width()/2;
			$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
			$('#b11').animate({top:240, left: vw-350},500);
			$('#b22').animate({top:240, left: vw-250},500);
			$('#b33').animate({top:240, left: vw-150},500);
			$('#b44').animate({top:240, left: vw-50},500);
			$('#b55').animate({top:240, left: vw+50},500);
			$('#b66').animate({top:240, left: vw+150},500);
			$('#b77').animate({top:240, left: vw+250},500);
		});

	// ====== Night sky stars generation ======
	(function generateStars(){
		var starsContainer = document.getElementById('stars');
		if(!starsContainer) return;
		var total = Math.min(180, Math.floor((window.innerWidth*window.innerHeight)/12000));
		for (var i=0; i<total; i++) {
			var s = document.createElement('div');
			s.className = 'star';
			var size = Math.random() < 0.85 ? 2 : 3;
			s.style.width = size+'px';
			s.style.height = size+'px';
			s.style.left = Math.floor(Math.random()*100)+'%';
			s.style.top = Math.floor(Math.random()*100)+'%';
			s.style.animationDelay = (Math.random()*2.5).toFixed(2)+'s';
			starsContainer.appendChild(s);
		}
	})();

	// ====== Name input flow + greeting + typing animation ======
	var nameForm = document.getElementById('nameForm');
	var namePrompt = document.getElementById('namePrompt');
	var typedText = document.getElementById('typedText');
	var audioEl = document.querySelector('audio.song');

	function typeText(fullText, cb) {
		var i = 0;
		typedText.textContent = '';
		var speed = 45;
		var container = document.getElementById('typedContainer');
		var fading = false;
		function step(){
			if (i < fullText.length) {
				typedText.textContent += fullText.charAt(i);
				i++;
				if (container && container.scrollHeight > container.clientHeight && !fading) {
					fading = true;
					$(typedText).fadeOut(300, function(){
						typedText.textContent = '';
						$(typedText).fadeIn(250, function(){
							fading = false;
							setTimeout(step, speed);
						});
					});
				} else {
					setTimeout(step, speed);
				}
			} else {
				if (typeof cb === 'function') cb();
			}
		}
		step();
	}

	function playMusic() {
		if (!audioEl) return;
		var p = audioEl.play();
		if (p && typeof p.catch === 'function') {
			p.catch(function(){ /* ignore autoplay block; user gesture will come from submit */ });
		}
	}
	function fadeInAudio(targetVolume, durationMs) {
		if (!audioEl) return;
		targetVolume = Math.max(0, Math.min(1, targetVolume || 1));
		durationMs = durationMs || 1500;
		var steps = 30, stepTime = durationMs / steps;
		var current = audioEl.volume || 0;
		var delta = (targetVolume - current) / steps;
		var t = setInterval(function(){
			current += delta;
			if ((delta >= 0 && current >= targetVolume) || (delta < 0 && current <= targetVolume)) {
				audioEl.volume = targetVolume;
				clearInterval(t);
				return;
			}
			audioEl.volume = Math.max(0, Math.min(1, current));
		}, stepTime);
	}

	function startFloatingText(){
		if (window.__floatTextStarted) return; 
		window.__floatTextStarted = true;
		var phrases = [
			"ehh iyenn,sehat yenn?",
			"asekk yen sehat yen?😅",
			"ahmassaaa😂",
			"yooo tidur yoo🤩",
			"awokawok",
			"gaaaaaaaaaaaaa isssssssss😂",
			"balik lagi di chanel izaaaa ganiiiiiiii🤩",
			"om roy🤩",
			"mang mamad🤩",
			"irana bidadari🤩",
			"irana cantik🤩",
			"kakanyah iza gani🤩",
			"Good night iran✨",
			"Good night n Syafakillah kakaknyah iza gani✨",
			"iiiitakotnyeuhhhhhhhhh",
		];
		function spawn(){
			var el = document.createElement('div');
			el.className = 'float-text';
			el.textContent = phrases[Math.floor(Math.random()*phrases.length)];
			var vw = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
			var vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
			var minLeft = 10, maxLeft = Math.max(10, vw - 220);
			var left = Math.floor(minLeft + Math.random()* (maxLeft - minLeft));
			var bottom = Math.floor(30 + Math.random()* Math.max(40, (vh*0.25)));
			el.style.left = left + 'px';
			el.style.bottom = bottom + 'px';
			document.body.appendChild(el);
			setTimeout(function(){
				if (el && el.parentNode) el.parentNode.removeChild(el);
			}, 4500);
		}
		spawn();
		window.__floatInterval = setInterval(spawn, 3200);
	}

	if (nameForm) {
		nameForm.addEventListener('submit', function(e){
			e.preventDefault();
			var name = (document.getElementById('username').value || '').trim();
			if(!name) return;
			// Prime audio on user gesture for autoplay policies
			if (audioEl) { audioEl.volume = 0; audioEl.play().catch(function(){}); }
			// Tampilkan sapaan sopan di popup bertema malam
			var greet = 'Selamat malam, '+name+'! Senang bertemu denganmu di bawah langit malam ini.✨';
			$('#nameForm').hide();
			$('.name-box h3').text('Hai, '+name+'🤩');
			$('#greetText').text(greet);
$('#greetBox').fadeIn('fast');
startFloatingText();
$('.message').fadeIn('slow');
$('.intro-type-wrap').fadeIn('fast', function(){
  var target = document.getElementById('introType');
  if (target) {
    var text = 'FLY TO THE MOON';
    var i = 0;
    target.textContent = '';
    (function step(){ if (i < text.length) { target.textContent += text.charAt(i++); setTimeout(step, 60); } })();
  }
});
$('.post-intro-wrap').fadeIn('fast');
// Mulai musik dan fade-in, lalu jeda 10 detik sebelum teks inti
fadeInAudio(0.9, 1800);
setTimeout(function(){
				$(namePrompt).fadeOut('fast');
				var core = `Ku ucapkan syukur alhamdulillah kepadamu ya rabb, atas nikmat dan rahmatmu yang selalu kau limpahkan kepadaku. Sehingga atas berkat rahmatmu inilah Zaid masih bisa untuk membuat sebuah karya yang Zaid buat sendiri ini, dengan cara sedikit mengubah code Selamat ulang tahun yang sudah zaid buat bulan-bulan lalu. untuk kemudian Zaid berikan kepada salah satu makhluk ciptaanmu yang cantik dan indah ini.yapp dia ialah irana ya rabb. terima kasih ya rabb terima kasih atas scenario perjalanan hidupku yang telah kau cipatakan untuk aku bermualah dan bersosial di muka bumi  ini yang sangat seru. ya Allah engkau mengetahui isi hati setiap hamba hambamu dimuka bumi ini. entahlah ya Allah semenjak aku mengenal ia dan tidak sengaja mengechat iaa di WA, entahlah zaid merasakan sesuatu yang berbeda di dalam hati zaid ni ya rabb. Semoga rasa yang telah kau berikan ini menjadikanku untuk lebih bersemangat lagi dalam menjalani kehidupan ini Aamiin
		
				
ya Allah yennnnn,makasihh yahhh udah terbuka banget sama zaid hehehehe thank u yo bro😅,eyoyoyooooo Selamat malam Iran,hehehe sehat yen sehat😅,yahhhh kamu wes turu  yo bro?, bagus-bagus rapopo rapopo mantap-mantap,🤗 Yen makasih ya udah nulis itu tadi buat Zaid hehehe zaid jadii tehura hoho baru kali kaya gini sama ciwi aowkawok.

yennnn  Kita berdua berada di titik yang sama brooo,kita mencoba tuk meraba-raba arah di tengah ketidakpastian ini. Kamu benar yen,masa kita sekarang ini memang rada rada susah lah yahh. Jalan kita bisa berubah kapan saja,samaa kokk zaid juga tuk mencoba realistis. Tapi bagiku, realistis bukan berarti menyerah pada harapan.Realistis adalah menerima bahwa takdir ada di tangan Allah, dan tugas kita adalah berikhtiar dan berdoa.

ohhh iyahh yennn pas iyen ngomong "aku gatau apakah nanti jodohku malaikat maut atau orang lain", awokawok sama kokk yennn sama kaya  cerminan dari hatiku sendiri saat ini. Aku juga tidak tahu. Tapi itulah mengapa kita harus mengupayakan yang terbaik. Bukan untuk membuktikan diri kepada orang lain, melainkan untuk memantaskan diri di hadapan-Nya. Aku berusaha menjadi versi terbaik dari diriku, tidak hanya untuk takdir yang sudah Allah siapkan, tapi juga agar kelak, jika memang takdir kita bersatu, aku bisa menjadi pasangan yang baik untukmu eaaaaaaaaaaa😂.

soal "mau gimana pun juga pasti nanti kamu bakal bertemu orang lain yang lebih baik dari aku di masa kuliah atau kerja" yapp mungkin itu benar yenn,tapii insyaAllah zaid usahakan yang terbaik yen(tetep inget iyen) asekk

awokawok iyenn kaya anak kecitt?🤭🤭,iiiiiiii iyennn anak kecit iii🤭,hohoho yessssssssssss i like thattttt iyennnnnn,zaid suka bermanja manja kok upsss,tapii yoo liat situasii wokehhh?,ada waktunyah kita mode serius ada waktunyah kita bermanja manja eaaa,jujur sifat kekanakan yang zaid suka kalau wes nikah nanti ada di kamu yen ups🤭

yooooooooooo lets goooo,Mari kita jaga komunikasi, tapi tidak perlu terlalu sering. Biarkan kerinduan itu tetap ada, biarkan jarak ini menjadi saksi dari keseriusan kita dalam berjuang. Aku akan menunggu, dan aku tahu kamu juga akan menungguku. Kita akan fokus pada kuliah, pada masa depan kita, dan pada ibadah kita.✨

Tentu, jika suatu saat nanti takdir berkata  "maaf kalo suatu hari nanti aku dah keduluan sama orang lain." santaiii yennnnn aku akan mendoakan kebahagiaanmu broooo. Tapi... biarkan aku tetap memiliki harapan dan doaku sendiri. Kau benar, Allah berkehendak sesuai persangkaan hamba-Nya. Dan persangkaanku, doaku, dan harapanku... semua bermuara padamu, Irana.✨

Wallahu a'lam. Segala sesuatu ada di tangan-Nya. Aku akan menjaga hati dan doaku, untukmu. Sampai nanti, saat waktunya tiba.✨

entahlah ini kata kata perpisahan atau bukan(asekkk)

zaid serahkan kepadamu yang mulia irana(zaid manut)`;
				startFloatingText();
				typeText(core);
			}, 10000);

		});
	}

	// ====== Retain old flows but hide manual buttons by default ======
	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#play').fadeIn('slow');
		});
	});
	$('#play').click(function(){
		var audio = $('.song')[0];
        audio.play();
        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');
		});
	});

	function loopOne() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b1').animate({left:randleft,bottom:randtop},10000,function(){
			loopOne();
		});
	}
	function loopTwo() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b2').animate({left:randleft,bottom:randtop},10000,function(){
			loopTwo();
		});
	}
	function loopThree() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b3').animate({left:randleft,bottom:randtop},10000,function(){
			loopThree();
		});
	}
	function loopFour() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b4').animate({left:randleft,bottom:randtop},10000,function(){
			loopFour();
		});
	}
	function loopFive() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b5').animate({left:randleft,bottom:randtop},10000,function(){
			loopFive();
		});
	}

	function loopSix() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b6').animate({left:randleft,bottom:randtop},10000,function(){
			loopSix();
		});
	}
	function loopSeven() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b7').animate({left:randleft,bottom:randtop},10000,function(){
			loopSeven();
		});
	}

	$('#balloons_flying').click(function(){
		$('.balloon-border').animate({top:-500},8000);
		$('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');
		loopOne();
		loopTwo();
		loopThree();
		loopFour();
		loopFive();
		loopSix();
		loopSeven();
		
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});

		
	$('#wish_message').click(function(){
			 vw = $(window).width()/2;

		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		$('#b1').attr('id','b11');
		$('#b2').attr('id','b22')
		$('#b3').attr('id','b33')
		$('#b4').attr('id','b44')
		$('#b5').attr('id','b55')
		$('#b6').attr('id','b66')
		$('#b7').attr('id','b77')
		$('#b11').animate({top:240, left: vw-350},500);
		$('#b22').animate({top:240, left: vw-250},500);
		$('#b33').animate({top:240, left: vw-150},500);
		$('#b44').animate({top:240, left: vw-50},500);
		$('#b55').animate({top:240, left: vw+50},500);
		$('#b66').animate({top:240, left: vw+150},500);
		$('#b77').animate({top:240, left: vw+250},500);
		$('.balloons').css('opacity','0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});
	
	$('#story').click(function(){
		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});
		
		var i;

		function msgLoop (i) {
			$("p:nth-child("+i+")").fadeOut('slow').delay(800).promise().done(function(){
			i=i+1;
			$("p:nth-child("+i+")").fadeIn('slow').delay(5000);
			if(i==50){
				$("p:nth-child(49)").fadeOut('slow').promise().done(function () {
					$('.cake').fadeIn('fast');
				});
				
			}
			else{
				msgLoop(i);
			}			

		});
			// body...
		}
		
		msgLoop(0);
		
	});
});




//alert('hello');