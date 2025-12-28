import 'dart:convert';
import 'package:flutter/material.dart';
import 'navbar.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:http/http.dart' as http;
import 'package:url_launcher/url_launcher.dart';

class Beranda extends StatefulWidget {
  const Beranda({super.key});

  @override
  State<Beranda> createState() => _BerandaState();
}

class _BerandaState extends State<Beranda> {
  int currentIndex = 0;
  final Color primaryColor = const Color(0xFFBDE07F);

  String username = "";
  int userId = 0;
  String token = ""; // ================= JWT =================

  late Future<List<dynamic>> futureArtikel;

  // ================= SEARCH =================
  final TextEditingController searchController = TextEditingController();
  String searchText = "";

  static const String baseUrl = "http://172.20.10.3:5000";

  @override
  void initState() {
    super.initState();
    loadUsername();
    futureArtikel = fetchArtikel();
  }

  Future<void> loadUsername() async {
    final prefs = await SharedPreferences.getInstance();
    setState(() {
      username = prefs.getString('username') ?? '';
      userId = prefs.getInt('user_id') ?? 0;
      token = prefs.getString('access_token') ?? ''; // ================= JWT =================
    });
  }

  Future<List<dynamic>> fetchArtikel() async {
    try {
      final response = await http.get(
        Uri.parse("$baseUrl/api/mobile/artikel/"),
        headers: {
          "Accept": "application/json",
          if (token.isNotEmpty)
            "Authorization": "Bearer $token", // ================= JWT =================
        },
      );

      if (response.statusCode == 200) {
        final data = json.decode(response.body);
        if (data is List) return data;
        throw Exception("Format data artikel tidak valid");
      }

      // ================= JWT EXPIRED =================
      if (response.statusCode == 401) {
        await logout();
        throw Exception("Session habis, silakan login ulang");
      }

      throw Exception("Server error ${response.statusCode}");
    } catch (e) {
      debugPrint("ERROR FETCH ARTIKEL: $e");
      rethrow;
    }
  }

  Future<void> logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();

    if (!mounted) return;

    Navigator.pushNamedAndRemoveUntil(
      context,
      '/beranda',
      (route) => false,
    );
  }

  void onNavbarTap(int index) {
    if (index == currentIndex) return;

    setState(() => currentIndex = index);

    switch (index) {
      case 0:
        Navigator.pushNamed(context, '/beranda');
        break;
      case 1:
        Navigator.pushNamed(context, '/cektumbuhkembang');
        break;
      case 2:
        Navigator.pushNamed(context, '/kuis');
        break;
      case 3:
        Navigator.pushNamed(context, '/aktivitas');
        break;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,

      // ================= BODY =================
      body: Column(
        children: [
          // ================= HEADER =================
          Container(
            width: double.infinity,
            padding: const EdgeInsets.fromLTRB(20, 55, 20, 25),
            decoration: BoxDecoration(
              color: primaryColor,
              borderRadius: const BorderRadius.only(
                bottomLeft: Radius.circular(40),
                bottomRight: Radius.circular(40),
              ),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      username.isEmpty ? "Hi, Ibu 👋" : "Hi, $username 👋",
                      style: const TextStyle(
                        fontSize: 24,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                      ),
                    ),
                    Builder(
                      builder: (context) => IconButton(
                        icon: const Icon(Icons.menu, color: Colors.white),
                        onPressed: () =>
                            Scaffold.of(context).openEndDrawer(),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 5),
                const Text(
                  "Ayo cek fitur yang tersedia!",
                  style: TextStyle(fontSize: 16, color: Colors.white),
                ),
                const SizedBox(height: 20),
                Container(
                  height: 48,
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(14),
                  ),
                  child: TextField(
                    controller: searchController,
                    onChanged: (value) {
                      setState(() {
                        searchText = value.toLowerCase();
                      });
                    },
                    decoration: const InputDecoration(
                      prefixIcon: Icon(Icons.search),
                      hintText: "Cari fitur...",
                      border: InputBorder.none,
                      contentPadding: EdgeInsets.only(top: 12),
                    ),
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 20),

          // ================= ICON FITUR =================
          SizedBox(
            height: 110,
            child: ListView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 20),
              children: [
                // if (searchText.isEmpty || searchText.contains("reward"))
                //  const FiturIcon(
                //  title: "Rewards",
                //   icon: Icons.emoji_events,
                //    route: '/reward',
                // ),
                if (searchText.isEmpty || searchText.contains("kuis"))
                  const FiturIcon(
                    title: "Kuis",
                    icon: Icons.quiz,
                    route: '/kuis',
                  ),
                if (searchText.isEmpty || searchText.contains("tumbuh"))
                  const FiturIcon(
                    title: "Tumbuh",
                    icon: Icons.child_care,
                    route: '/cektumbuhkembang',
                  ),
             //   if (searchText.isEmpty || searchText.contains("imunisasi"))
              //    const FiturIcon(
               //     title: "Imunisasi",
               //     icon: Icons.calendar_month,
               //     route: '/imunisasi',
               //   ),
                if (searchText.isEmpty || searchText.contains("aktivitas"))
                  const FiturIcon(
                    title: "Aktivitas",
                    icon: Icons.star,
                    route: '/aktivitas',
                  ),
              ],
            ),
          ),

          const SizedBox(height: 15),

          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Row(
              children: const [
                Text(
                  "Informasi Edukasi",
                  style: TextStyle(
                    fontSize: 22,
                    fontWeight: FontWeight.bold,
                    color: Color(0xFF386641),
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 10),

          // ================= ARTIKEL =================
          Expanded(
            child: FutureBuilder<List<dynamic>>(
              future: futureArtikel,
              builder: (context, snapshot) {
                if (snapshot.connectionState == ConnectionState.waiting) {
                  return const Center(child: CircularProgressIndicator());
                }

                if (snapshot.hasError) {
                  return Center(
                    child: Text("Error: ${snapshot.error}"),
                  );
                }

                final articles = snapshot.data!;

                return ListView.builder(
                  padding: const EdgeInsets.symmetric(horizontal: 20),
                  itemCount: articles.length,
                  itemBuilder: (context, index) {
                    final artikel = articles[index];
                    return InfoCard(
                      imageUrl: artikel['gambar'] ??
                          "https://via.placeholder.com/300",
                      title: artikel['judul'] ?? '',
                      desc: artikel['konten'] ?? '',
                      link: artikel['link'] ?? '',
                    );
                  },
                );
              },
            ),
          ),
        ],
      ),

      // ================= END DRAWER =================
      endDrawer: Drawer(
        child: ListView(
          padding: EdgeInsets.zero,
          children: [
            DrawerHeader(
              decoration: BoxDecoration(color: primaryColor),
              child: const Text(
                'Menu Aplikasi',
                style: TextStyle(color: Colors.white, fontSize: 24),
              ),
            ),
            if (username.isNotEmpty)
              ListTile(
                leading: const Icon(Icons.person, color: Colors.blue),
                title: const Text('Profile'),
                onTap: () {
                  Navigator.pop(context);
                  Navigator.pushNamed(
                    context,
                    '/profile',
                    arguments: userId,
                  );
                },
              ),
            username.isEmpty
                ? ListTile(
                    leading: const Icon(Icons.login, color: Colors.green),
                    title: const Text('Login'),
                    onTap: () {
                      Navigator.pop(context);
                      Navigator.pushNamed(context, '/login');
                    },
                  )
                : ListTile(
                    leading: const Icon(Icons.logout, color: Colors.red),
                    title: const Text('Logout'),
                    onTap: logout,
                  ),
          ],
        ),
      ),

      // ================= NAVBAR =================
      bottomNavigationBar: CustomNavbar(
        currentIndex: currentIndex,
        onTap: onNavbarTap,
      ),
    );
  }
}

// =====================================================
// FiturIcon
// =====================================================
class FiturIcon extends StatelessWidget {
  final String title;
  final IconData icon;
  final String route;

  const FiturIcon({
    super.key,
    required this.title,
    required this.icon,
    required this.route,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () => Navigator.pushNamed(context, route),
      child: Container(
        width: 85,
        margin: const EdgeInsets.only(right: 15),
        child: Column(
          children: [
            Container(
              width: 65,
              height: 65,
              decoration: BoxDecoration(
                color: const Color(0xFFF3FCE4),
                borderRadius: BorderRadius.circular(20),
              ),
              child: Icon(
                icon,
                size: 28,
                color: const Color(0xFF386641),
              ),
            ),
            const SizedBox(height: 5),
            Text(
              title,
              style: const TextStyle(
                fontSize: 14,
                color: Color(0xFF386641),
              ),
            )
          ],
        ),
      ),
    );
  }
}

// =====================================================
// InfoCard
// =====================================================
class InfoCard extends StatelessWidget {
  final String imageUrl;
  final String title;
  final String desc;
  final String link;

  const InfoCard({
    super.key,
    required this.imageUrl,
    required this.title,
    required this.desc,
    required this.link,
  });

  Future<void> _openLink() async {
    if (link.isEmpty) return;
    final uri = Uri.parse(link);
    await launchUrl(uri, mode: LaunchMode.externalApplication);
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 18),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        boxShadow: const [
          BoxShadow(color: Colors.black12, blurRadius: 6)
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          ClipRRect(
            borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
            child: Image.network(
              imageUrl,
              height: 160,
              width: double.infinity,
              fit: BoxFit.cover,
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(15),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: const TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.bold,
                    color: Color(0xFF386641),
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  desc,
                  maxLines: 3,
                  overflow: TextOverflow.ellipsis,
                ),
                const SizedBox(height: 8),
                if (link.isNotEmpty)
                  GestureDetector(
                    onTap: _openLink,
                    child: const Text(
                      "Baca selengkapnya",
                      style: TextStyle(
                        color: Colors.blue,
                        fontWeight: FontWeight.w600,
                      ),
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
