import 'package:flutter/material.dart';
import 'dart:async'; // Diperlukan untuk Timer

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: const SplashScreen(),
    );
  }
}

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {

  @override
  void initState() {
    super.initState();
    // Timer selama 3 detik sebelum pindah halaman
    Timer(const Duration(seconds: 3), () {
      Navigator.of(context).pushReplacement(
        MaterialPageRoute(builder: (context) => const HomeScreen()),
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      // Warna background sesuai request: BDE07F
      backgroundColor: const Color(0xFFBDE07F),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            // --- BAGIAN LOGO ---
            Container(
              width: 300,
              height: 300,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(
                  // Garis putih samar
                  color: Colors.white.withOpacity(0.5), 
                  width: 1.5,
                ),
              ),
              child: Center(
                // Logo diambil dari assets
                child: Image.asset(
                  'assets/logo.png',
                  width: 180,
                  fit: BoxFit.contain,
                ),
              ),
            ),

            const SizedBox(height: 50), // Jarak antara Logo dan Loading

            // --- BAGIAN LOADING ---
            const CircularProgressIndicator(
              // Warna loading putih agar kontras dengan hijau
              color: Colors.white, 
              strokeWidth: 3.0, // Ketebalan garis loading
            ),
             const SizedBox(height: 20),
             // Opsional: Tambahan teks "Loading..." kecil di bawahnya
             const Text(
               "Loading...",
               style: TextStyle(
                 color: Colors.white,
                 fontSize: 14,
               ),
             )
          ],
        ),
      ),
    );
  }
}

// Halaman Tujuan (Home)
class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Home"), backgroundColor: Colors.green),
      body: const Center(child: Text("Halaman Utama KidGrowth")),
    );
  }
}