import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';

class LoginPage extends StatefulWidget {
  const LoginPage({super.key});

  @override
  _LoginPageState createState() => _LoginPageState();
}

class _LoginPageState extends State<LoginPage> {
  final TextEditingController usernameController = TextEditingController();
  final TextEditingController passwordController = TextEditingController();

  bool rememberMe = false;
  bool isLoading = false;

  // ===================== FUNGSI LOGIN API =====================
  Future<void> loginUser() async {
    final username = usernameController.text.trim();
    final password = passwordController.text.trim();

    if (username.isEmpty || password.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Username dan Password tidak boleh kosong!"),
          backgroundColor: Colors.red,
        ),
      );
      return;
    }

    setState(() => isLoading = true);

    try {
      final url = Uri.parse("http://172.20.10.3:5000/api/auth/mobile/login");

      final response = await http.post(
        url,
        headers: {"Content-Type": "application/json"},
        body: jsonEncode({
          "username": username,
          "password": password,
        }),
      );

      print("STATUS: ${response.statusCode}");
      print("BODY: ${response.body}");

      dynamic data;

      // ====== CEK JIKA RESPONSE BUKAN JSON ======
      try {
        data = jsonDecode(response.body);
      } catch (jsonError) {
        print("JSON ERROR: $jsonError");
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text("Server tidak mengembalikan data JSON yang valid."),
            backgroundColor: Colors.red,
          ),
        );
        return;
      }

      if (data is! Map) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text("Format respons server tidak sesuai."),
            backgroundColor: Colors.red,
          ),
        );
        return;
      }

      // =============== LOGIN BERHASIL ===============
      if (response.statusCode == 200 && data["success"] == true) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(data["message"] ?? "Login berhasil."),
            backgroundColor: Colors.green,
          ),
        );

        // =============== SIMPAN SEMUA DATA PROFIL + JWT ===============
        SharedPreferences prefs = await SharedPreferences.getInstance();

        // 🔐 SIMPAN TOKEN JWT
        await prefs.setString("token", data["access_token"]);

        // DATA USER
        await prefs.setString("username", data["user"]["username"]);
        await prefs.setString("nama_anak", data["user"]["nama_anak"]);
        await prefs.setString(
            "tanggal_lahir_anak", data["user"]["tanggal_lahir_anak"]);
        await prefs.setString("email", data["user"]["email"]);
        await prefs.setInt("user_id", data["user"]["id"]);

        // (OPSIONAL) STATUS LOGIN
        await prefs.setBool("is_logged_in", true);

        print("DATA TERSIMPAN:");
        print("TOKEN    = ${data["access_token"]}");
        print("USERNAME = ${data["user"]["username"]}");
        print("NAMA ANAK = ${data["user"]["nama_anak"]}");
        print("TGL LAHIR = ${data["user"]["tanggal_lahir_anak"]}");
        print("EMAIL     = ${data["user"]["email"]}");

        // =============== PINDAH KE BERANDA ===============
        Future.delayed(const Duration(milliseconds: 800), () {
          if (!mounted) return;
          Navigator.pushReplacementNamed(context, '/beranda');
        });
      }

      // =============== LOGIN GAGAL ===============
      else {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(data["message"] ?? "Login gagal."),
            backgroundColor: Colors.red,
          ),
        );
      }
    } catch (e) {
      print("ERROR: $e");
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text("Gagal menghubungi server: $e"),
          backgroundColor: Colors.red,
        ),
      );
    } finally {
      setState(() => isLoading = false);
    }
  }

  // ===================== UI LOGIN PAGE =====================
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        width: double.infinity,
        height: double.infinity,
        decoration: const BoxDecoration(
          color: Color.fromARGB(255, 219, 240, 185),
        ),
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 130),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              const SizedBox(height: 50),
              const Text(
                "Login",
                style: TextStyle(
                  fontSize: 28,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFF0F620C),
                ),
              ),
              const SizedBox(height: 30),
              TextField(
                controller: usernameController,
                decoration: InputDecoration(
                  prefixIcon: const Icon(Icons.person),
                  hintText: "Username",
                  filled: true,
                  fillColor: Colors.white,
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                  ),
                ),
              ),
              const SizedBox(height: 20),
              TextField(
                controller: passwordController,
                obscureText: true,
                decoration: InputDecoration(
                  prefixIcon: const Icon(Icons.lock),
                  hintText: "Password",
                  filled: true,
                  fillColor: Colors.white,
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                  ),
                ),
              ),
              const SizedBox(height: 10),
              Row(
                children: [
                  Checkbox(
                    value: rememberMe,
                    onChanged: (value) {
                      setState(() {
                        rememberMe = value!;
                      });
                    },
                  ),
                  const Text("Ingat saya"),
                ],
              ),
              const SizedBox(height: 10),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: isLoading ? null : loginUser,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF8BC34A),
                    padding: const EdgeInsets.symmetric(vertical: 14),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12),
                    ),
                  ),
                  child: isLoading
                      ? const CircularProgressIndicator(color: Colors.white)
                      : const Text(
                          "Login",
                          style: TextStyle(
                            fontSize: 18,
                            color: Colors.white,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                ),
              ),
              const SizedBox(height: 20),
              GestureDetector(
                onTap: () {
                  Navigator.pushNamed(context, '/register');
                },
                child: const Text(
                  "Belum punya akun? Register Sekarang!",
                  style: TextStyle(
                    fontSize: 14,
                    color: Colors.green,
                    decoration: TextDecoration.underline,
                  ),
                ),
              ),
              const SizedBox(height: 40),
            ],
          ),
        ),
      ),
    );
  }
}
