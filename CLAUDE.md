# Furry Tail: project notes for Claude

## Video and audio production tools

Use these free tools for any video with sound, voiceover or audio: reels,
stories, ads, the brand film, product videos, website video. Never suggest
ElevenLabs or other paid tools in their place unless the user asks for them.

| Job | Tool |
| --- | --- |
| Voiceover / text-to-speech | Voice Studio |
| Video generation | OpenHiggsfield |
| Transcription and timed captions | Open Whisper |
| Sound list (cue sheet per beat or scene) | SFXwright |
| Sound effects | Earshot |
| Stock audio and music beds | Openverse API (`https://api.openverse.org/v1/audio/?q=...`) |
| Film styles made in code | Lemo-Opuscar plugin (enabled in `.claude/settings.json`) |
| Audio analysis (beats, tempo, onsets for cutting to music) | librosa (Python) |
| Editing and final render | Shotcut (`shotcut`, renders with `melt`) |
| 3D scenes and product renders | Blender, through the Blender MCP server in `.mcp.json` |

The order to work in:

1. Script first, split into beats or scenes.
2. Build the sound list in SFXwright, one row per beat or scene with the cue and its timestamp.
3. Record the voiceover in Voice Studio, one beat at a time, or record the user if the piece needs their own voice.
4. Generate the video in OpenHiggsfield, one clip per beat, at the aspect ratio the platform needs (9:16 for reels and stories).
5. Make each sound effect on the list in Earshot, cut to the length of its beat.
6. Pull any recorded sound or music from Openverse. Use only licences that allow commercial use (CC0, CC BY, CC BY-SA), and put the credit for each track in the caption, post notes or video credits.
7. Cut to the music: run librosa on the music bed to get beat and onset times, and land cuts on them.
8. Assemble and render in Shotcut.
9. Transcribe the final voiceover with Open Whisper, then check the captions word for word against the script before burning them in.

Blender MCP needs Blender open on the user's computer with the Blender MCP
add-on running; a cloud session has no Blender to talk to.

`.claude/skills/ig-reel/SKILL.md` applies this list to Instagram reels.
