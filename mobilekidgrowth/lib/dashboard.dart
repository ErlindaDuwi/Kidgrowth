import 'package:flutter/material.dart';

class DashboardAwal extends StatefulWidget {
  const DashboardAwal({super.key});

  @override
  State<DashboardAwal> createState() => _DashboardAwalState();
}

class _DashboardAwalState extends State<DashboardAwal> {

  @override
  void initState() {
    super.initState();

    // Auto pindah ke login setelah 3 detik
    Future.delayed(const Duration(seconds: 3), () {
      if (!mounted) return;
      Navigator.pushReplacementNamed(context, '/dashboard2');
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFB2FF59), // warna sesuai permintaan
      body: Stack(
        children: [

          // ===================== LOGO DI TENGAH =====================
          Center(
            child: Image.asset(
              "assets/logomobile.png", // ganti sesuai nama file logomu
              width: 300,
              fit: BoxFit.contain,
            ),
          ),

          // ===================== LOADING DI BAWAH =====================
          Positioned(
            bottom: 50,
            left: 0,
            right: 0,
            child: Column(
              children: const [
                CircularProgressIndicator(
                  strokeWidth: 3,
                  valueColor: AlwaysStoppedAnimation<Color>(Colors.white),
                ),
                SizedBox(height: 12),
                Text(
                  "Loading...",
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 16,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
