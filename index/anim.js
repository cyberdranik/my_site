	function sayHello(){
		var name = prompt ("Привет ты хочешь игровой компютер?") ;
		if(name !== null){
			window.alert("А не получишь :) Иди копи на RTX 4060 TI ");
		}
	}

	function explore() {

		var locacions = ["'S.T.A.L.K.E.R','fallout','minecraft','Sabnautica'"];

		var items = ["'Процессор','Материнская плата','Видеокарта',Кулер процессора','Оперативная память','Накопитель (HDD или SSD)','Блок питания','Корпус'"];

		var choseLocation = locations[Math.floor(Math.random()*locations.lenght)];

		document.getElementByld("loop-setion").innerHTML = "";

		for (i = 1; i < 4; i++) {

			var foundItem = items[Math.floor(Math.random()*items.length)];

			$('#loop-section').append("<p>"+foundItem+", </p>");
		}
	}

	function playGame(){

		var favCharacter = prompt("Твой любимый персонаж в сталкер?");

		var favMonster = prompt("Твой любимый мутант в сталкер?");

		var build = window.prompt(favCharacter+ " сталкер новичек смог пробежат пулемет на блокпосте и увидел бегущего на него "+favMonster+" дальейщий выбор действий 'стрелять в плоть из пистоета'(сокрощено 1),'бежать в деревню новичков'(сокрощено 2) или претворится мертвым'(сокрощено 3).");

		if(build =="1") {

			window.alert(favCharacter+" берет пистолет и он клинит итог ваши последние слова Б%#ТЬ "+favMonster+" убил вас КОНЕЦ. ты еще не готов идти в зону");

		}

		if(build =="2") {

			window.alert(favCharacter+" бежит в деревню и спосается через 3 месеца он подходит к исполнителю желаний в саркафаге и загадывоет богатства и умерает КОНЕЦ. ты готов к походу в зону");

		}

		if(build =="3") {

			window.alert(favCharacter+" претворился мертвым но "+favMonster+" его роскусил а потом убил и потом сйел КОНЕЦ. ты не готов идти в зону");

		}

	}

	$('#creeper').click(function(){

    	$('#creeper').addClass('defeated');

    });