import 'package:flutter/material.dart';

class WelcomePage extends StatelessWidget {
  const WelcomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color.fromARGB(255, 219, 240, 185),

      body: SafeArea(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [

            const SizedBox(height: 20),

            // ===================== LOGO =====================
            Image.asset(
              "assets/logomobile.png",
              width: 300,
              fit: BoxFit.contain,
            ),

            const SizedBox(height: 30),

            // ===================== TITLE =====================
            const Text(
              "Welcome to KidGrowth!",
              style: TextStyle(
                fontSize: 26,
                fontWeight: FontWeight.bold,
                color: Colors.black87,
              ),
            ),

            const SizedBox(height: 10),

            // ===================== SUBTITLE =====================
            const Padding(
              padding: EdgeInsets.symmetric(horizontal: 30),
              child: Text(
                "Pemantauan tumbuh kembang anak\nlebih mudah dalam satu aplikasi.",
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontSize: 16,
                  color: Colors.black54,
                  height: 1.4,
                ),
              ),
            ),

            const SizedBox(height: 40),

            // ===================== BUTTON LOGIN (STUCK MODE) =====================
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 40),
              child: SizedBox(
                width: double.infinity,
                height: 48,
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.pushNamed(context, "/login");
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF8BC34A), // tetap hijau
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(10),
                    ),
                  ),
                  child: const Text(
                    "Login",
                    style: TextStyle(
                      fontSize: 18,
                      color: Colors.white, // tetap putih
                    ),
                  ),
                ),
              ),
            ),

            const SizedBox(height: 18),

            // ===================== BUTTON REGISTER (STUCK MODE) =====================
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 40),
              child: SizedBox(
                width: double.infinity,
                height: 48,
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.pushNamed(context, "/register");
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF8BC34A), // stuck hijau
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(10),
                    ),
                  ),
                  child: const Text(
                    "Register",
                    style: TextStyle(
                      fontSize: 18,
                      color: Colors.white, // stuck putih
                    ),
                  ),
                ),
              ),
            ),

          ],
        ),
      ),
    );
  }
}
