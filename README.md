# design-system (skill apple-ui)

## Cây thư mục
    SKILL.md            luật chung cho AI agent
    tokens.json         nguồn duy nhất của màu, khoảng cách, bo góc
    platforms/          luật riêng cho ios, android, wpf
    scripts/build.mjs   sinh theme (cần Node.js, không cần npm install)
    wpf/Controls.xaml   style nút và ô nhập cho WPF
    dist/               theme đã sinh cho 3 nền tảng

## Dùng
1. Đẩy thư mục này lên một repo GitHub tên `design-system`.
2. Trong mỗi dự án:
       git submodule add <url-repo> .github/skills/apple-ui
3. Đổi token: sửa `tokens.json`, chạy `node scripts/build.mjs`, commit.
4. Ở dự án, cập nhật: `git submodule update --remote .github/skills/apple-ui`

## Gắn vào WPF (App.xaml)
Đường dẫn dưới đây giả định project nằm ở thư mục gốc repo.

    <Application.Resources>
      <ResourceDictionary>
        <ResourceDictionary.MergedDictionaries>
          <ResourceDictionary Source="Themes/Theme.Light.xaml"/>
          <ResourceDictionary Source="Themes/Controls.xaml"/>
        </ResourceDictionary.MergedDictionaries>
      </ResourceDictionary>
    </Application.Resources>

Thêm vào file `.csproj` để dùng thẳng file trong submodule:

    <ItemGroup>
      <Page Include=".github\skills\apple-ui\dist\wpf\Theme.*.xaml" Link="Themes\%(Filename)%(Extension)"/>
      <Page Include=".github\skills\apple-ui\wpf\Controls.xaml" Link="Themes\Controls.xaml"/>
    </ItemGroup>

Ví dụ:

    <Window ... Background="{DynamicResource BgBrush}">
      <Button Style="{StaticResource PrimaryButton}" Content="Lưu"/>
    </Window>
