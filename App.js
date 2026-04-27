/**
 * PROYECTO #1 - Signos del Zodiaco
 * Universidad Técnica Nacional
 * Curso: Web 3 / Desarrollo Móvil
 *
 * Basado en el Ejemplo #2 de React Native (FlatList con imágenes locales)
 *
 * INSTRUCCIONES DE USO:
 * 1. Cree un nuevo proyecto: npx react-native init ProyectoZodiaco
 * 2. Copie este archivo App.js en la raíz del proyecto.
 * 3. Cree la carpeta: assets/imagenes/  dentro del proyecto.
 * 4. Copie todas las imágenes del Zodiaco dentro de assets/imagenes/
 * 5. Copie el logo de la universidad en assets/logo_universidad.png
 * 6. Ejecute: npx react-native run-android  (o run-ios)
 */

import {
  FlatList,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

// ─────────────────────────────────────────────
//  DATOS LOCALES DE CADA SIGNO ZODIACAL
// ─────────────────────────────────────────────
const signosZodiaco = [
  {
    id: '1',
    nombre: 'Acuario',
    fechas: '20 Enero – 18 Febrero',
    elemento: 'Aire',
    astro: 'Urano',
    piedra: 'Amatista',
    imagen: require('./assets/imagenes/01_Acuario.png'),
  },
  {
    id: '2',
    nombre: 'Piscis',
    fechas: '19 Febrero – 20 Marzo',
    elemento: 'Agua',
    astro: 'Neptuno',
    piedra: 'Aguamarina',
    imagen: require('./assets/imagenes/02_Pisis.png'),
  },
  {
    id: '3',
    nombre: 'Aries',
    fechas: '21 Marzo – 19 Abril',
    elemento: 'Fuego',
    astro: 'Marte',
    piedra: 'Diamante',
    imagen: require('./assets/imagenes/03_Aries.png'),
  },
  {
    id: '4',
    nombre: 'Tauro',
    fechas: '20 Abril – 20 Mayo',
    elemento: 'Tierra',
    astro: 'Venus',
    piedra: 'Esmeralda',
    imagen: require('./assets/imagenes/04_Tauro.png'),
  },
  {
    id: '5',
    nombre: 'Géminis',
    fechas: '21 Mayo – 20 Junio',
    elemento: 'Aire',
    astro: 'Mercurio',
    piedra: 'Ágata',
    imagen: require('./assets/imagenes/05_Geminis.png'),
  },
  {
    id: '6',
    nombre: 'Cáncer',
    fechas: '21 Junio – 22 Julio',
    elemento: 'Agua',
    astro: 'Luna',
    piedra: 'Perla',
    imagen: require('./assets/imagenes/06_Cancer.png'),
  },
  {
    id: '7',
    nombre: 'Leo',
    fechas: '23 Julio – 22 Agosto',
    elemento: 'Fuego',
    astro: 'Sol',
    piedra: 'Rubí',
    imagen: require('./assets/imagenes/07_Leo.png'),
  },
  {
    id: '8',
    nombre: 'Virgo',
    fechas: '23 Agosto – 22 Septiembre',
    elemento: 'Tierra',
    astro: 'Mercurio',
    piedra: 'Zafiro',
    imagen: require('./assets/imagenes/08_Virgo.png'),
  },
  {
    id: '9',
    nombre: 'Libra',
    fechas: '23 Septiembre – 22 Octubre',
    elemento: 'Aire',
    astro: 'Venus',
    piedra: 'Ópalo',
    imagen: require('./assets/imagenes/09_Libra.png'),
  },
  {
    id: '10',
    nombre: 'Escorpio',
    fechas: '23 Octubre – 21 Noviembre',
    elemento: 'Agua',
    astro: 'Plutón',
    piedra: 'Topacio',
    imagen: require('./assets/imagenes/10_Escorpio.png'),
  },
  {
    id: '11',
    nombre: 'Sagitario',
    fechas: '22 Noviembre – 21 Diciembre',
    elemento: 'Fuego',
    astro: 'Júpiter',
    piedra: 'Turquesa',
    imagen: require('./assets/imagenes/11_Sagitario.png'),
  },
  {
    id: '12',
    nombre: 'Capricornio',
    fechas: '22 Diciembre – 19 Enero',
    elemento: 'Tierra',
    astro: 'Saturno',
    piedra: 'Granate',
    imagen: require('./assets/imagenes/12_Capricornio.png'),
  },
];

// ─────────────────────────────────────────────
//  COLORES POR ELEMENTO
// ─────────────────────────────────────────────
const coloresElemento = {
  Fuego: '#FF6B35',
  Tierra: '#6B8F4E',
  Aire:   '#5B9BD5',
  Agua:   '#3A86B4',
};

// ─────────────────────────────────────────────
//  COMPONENTE: Tarjeta de cada signo
// ─────────────────────────────────────────────
const TarjetaSigno = ({ item }) => {
  const colorElemento = coloresElemento[item.elemento] || '#888';

  return (
    <View style={styles.tarjeta}>
      {/* Imagen a la izquierda */}
      <Image source={item.imagen} style={styles.imagenSigno} />

      {/* Datos a la derecha */}
      <View style={styles.datosContenedor}>
        {/* Nombre del signo */}
        <Text style={styles.nombreSigno}>{item.nombre}</Text>

        {/* Fechas */}
        <View style={styles.filaInfo}>
          <Text style={styles.etiqueta}>📅 Fechas:</Text>
          <Text style={styles.valor}>{item.fechas}</Text>
        </View>

        {/* Elemento con color */}
        <View style={styles.filaInfo}>
          <Text style={styles.etiqueta}>🔥 Elemento:</Text>
          <View style={[styles.badgeElemento, { backgroundColor: colorElemento }]}>
            <Text style={styles.badgeTexto}>{item.elemento}</Text>
          </View>
        </View>

        {/* Astro */}
        <View style={styles.filaInfo}>
          <Text style={styles.etiqueta}>⭐ Astro:</Text>
          <Text style={styles.valor}>{item.astro}</Text>
        </View>

        {/* Piedra preciosa */}
        <View style={styles.filaInfo}>
          <Text style={styles.etiqueta}>💎 Piedra:</Text>
          <Text style={styles.valor}>{item.piedra}</Text>
        </View>
      </View>
    </View>
  );
};

// ─────────────────────────────────────────────
//  COMPONENTE PRINCIPAL
// ─────────────────────────────────────────────
const App = () => {
  return (
    <SafeAreaView style={styles.contenedorPrincipal}>
      <StatusBar backgroundColor="#1a1a2e" barStyle="light-content" />

      {/* Encabezado */}
      <View style={styles.encabezado}>
        <Image
          source={require('./assets/logo_universidad.png')}
          style={styles.logoUniversidad}
          resizeMode="contain"
        />
        <View style={styles.encabezadoTextos}>
          <Text style={styles.tituloPrincipal}>Signos del Zodiaco</Text>
          <Text style={styles.subtitulo}>Universidad Técnica Nacional</Text>
        </View>
      </View>

      {/* Lista de signos usando FlatList (Ejemplo #2) */}
      <FlatList
        data={signosZodiaco}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <TarjetaSigno item={item} />}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

// ─────────────────────────────────────────────
//  ESTILOS
// ─────────────────────────────────────────────
const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },

  // ── Encabezado ──
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#7c4dff',
  },
  logoUniversidad: {
    width: 60,
    height: 60,
    marginRight: 12,
  },
  encabezadoTextos: {
    flex: 1,
  },
  tituloPrincipal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e8d5ff',
    letterSpacing: 1,
  },
  subtitulo: {
    fontSize: 12,
    color: '#a78bfa',
    marginTop: 2,
  },

  // ── Lista ──
  lista: {
    padding: 12,
    paddingBottom: 24,
  },

  // ── Tarjeta de signo ──
  tarjeta: {
    flexDirection: 'row',
    backgroundColor: '#16213e',
    borderRadius: 14,
    marginBottom: 14,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#7c4dff',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#7c4dff',
  },

  // Imagen a la izquierda
  imagenSigno: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginRight: 14,
    borderWidth: 2,
    borderColor: '#7c4dff',
  },

  // Datos a la derecha
  datosContenedor: {
    flex: 1,
  },
  nombreSigno: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e8d5ff',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  filaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    flexWrap: 'wrap',
  },
  etiqueta: {
    fontSize: 12,
    color: '#a78bfa',
    fontWeight: '600',
    marginRight: 4,
    width: 80,
  },
  valor: {
    fontSize: 12,
    color: '#c4b5fd',
    flex: 1,
  },

  // Badge de elemento
  badgeElemento: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
  },
  badgeTexto: {
    fontSize: 11,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default App;
