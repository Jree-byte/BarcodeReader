
import { CameraView, BarcodeScanningResult, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarcode] = useState('');

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permission}>
        <Button
          title="Allow camera"
          onPress={requestPermission}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8'],
        }}
        onBarcodeScanned={(result) => {
          if (!barcode) {
            setBarcode(result.data);
          }
        }}
      />

      <View style={styles.bottom}>
        <Text style={styles.barcode}>
          Barcode: {barcode || 'Scanning...'}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setBarcode('')}
        >
          <Text style={styles.buttonText}>SCAN AGAIN</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  permission: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottom: {
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.85)',
    padding: 12,
    borderRadius: 6,
  },
  barcode: {
    color: 'white',
    fontSize: 20,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#168bd2',
    paddingVertical: 13,
    paddingHorizontal: 30,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
  },
});