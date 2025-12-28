import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '/login.dart';
import '/register.dart';
import '/dashboard.dart';
import '/beranda.dart';
import '/kuis.dart';
import '/kuisform.dart';
import '/dashboard2.dart';
import '/profile.dart';
import '/cektumbuhkembang.dart';
import '/aktivitas.dart';
// ❌ JANGAN dipakai di routes karena butuh parameter
// import '/detail_aktivitas.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Kidgrowth',
      debugShowCheckedModeBanner: false,

      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple),
        useMaterial3: true,
      ),

      routes: {
        '/dashboard': (context) => const DashboardAwal(),
        '/login': (context) => const LoginPage(),
        '/register': (context) => const RegisterPage(),
        '/beranda': (context) => const Beranda(),
        '/kuis': (context) => const HalamanKuis(),
        '/kuisform': (context) => const QuizPage(),
        '/dashboard2': (context) => const WelcomePage(),
        '/cektumbuhkembang': (context) => const CekTumbuhKembangPage(),
        '/aktivitas': (context) => const AktivitasPage(),

        // ============================================
        // 🔥 ROUTE PROFILE — AUTO AMBIL user_id DARI PREFS
        // ============================================
        '/profile': (context) {
          return FutureBuilder<SharedPreferences>(
            future: SharedPreferences.getInstance(),
            builder: (context, snapshot) {
              if (!snapshot.hasData) {
                return const Scaffold(
                  body: Center(child: CircularProgressIndicator()),
                );
              }

              final prefs = snapshot.data!;
              final userId = prefs.getInt("user_id") ?? 0;

              return ProfilePage(userId: userId);
            },
          );
        },
      },

      initialRoute: '/dashboard',
    );
  }
}
