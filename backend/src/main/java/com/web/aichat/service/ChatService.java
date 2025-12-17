package com.web.aichat.service;

import com.web.aichat.model.ChatRoom;

import java.util.List;

public interface ChatService {
    //通过房间号与特定用户对话
    String doChat(Long roomId,String userPrompt);

    //返回对话列表；
    List<ChatRoom> getChatRoomList();
}
