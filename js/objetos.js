let objFigura ={
	'largo': 10, 
	'ancho': 10,
	'area' : function(){
		return this.largo * this.ancho;
	}, 
	'perimetro': function(){
		return 2*(this.largo + this.ancho);
	},
	'tipo' : function(){
		if(this.largo == this.ancho){
			return 'Cuadrado';
		} else {
			return 'Rectángulo';
		}
	},
	'pintar': function(contenedor){
		let arcImagen = `../img/`;
		if(this.largo == this.ancho){
			arcImagen = `${arcImagen}cuadrado.png`
		} else {
			arcImagen = `${arcImagen}rectangulo.png`
		}
		let objImagen = document.getElementById(contenedor);
		objImagen.src = arcImagen;

	}

}